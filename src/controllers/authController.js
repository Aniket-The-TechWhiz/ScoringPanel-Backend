const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

const bootstrapAdmin = async (req, res) => {
  const existingAdmin = await User.findOne({ role: "admin" });
  if (existingAdmin) {
    return res.status(409).json({ message: "Admin already exists" });
  }
  const { name, judgeId } = req.body;
  const admin = await User.create({ name, judgeId, role: "admin" });
  const token = signToken(admin);
  return res.status(201).json({ token, user: { id: admin._id, name: admin.name, role: admin.role, judgeId: admin.judgeId } });
};

const login = async (req, res) => {
  const { judgeId } = req.body;
  const user = await User.findOne({ judgeId });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const token = signToken(user);
  return res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      role: user.role,
      judgeId: user.judgeId,
      judgeType: user.judgeType
    }
  });
};

const createJudge = async (req, res) => {
  const { name, judgeId, judgeType } = req.body;
  const existing = await User.findOne({ judgeId, role: "judge" });
  if (existing) {
    return res.status(409).json({ message: "Judge already exists" });
  }
  const match = judgeId?.match(/\d+/);
  const numericId = match ? Number(match[0]) : 0;
  const inferredType = numericId >= 11 ? "External" : "Internal";
  const finalType = judgeType || inferredType;
  const judge = await User.create({ name, role: "judge", judgeId, judgeType: finalType });
  return res.status(201).json({
    id: judge._id,
    name: judge.name,
    role: judge.role,
    judgeId: judge.judgeId,
    judgeType: judge.judgeType
  });
};

const deleteAdmin = async (req, res) => {
  const admin = await User.findById(req.user._id);
  if (!admin || admin.role !== "admin") {
    return res.status(404).json({ message: "Admin not found" });
  }
  await admin.deleteOne();
  return res.json({ message: "Admin deleted" });
};

module.exports = {
  bootstrapAdmin,
  login,
  createJudge,
  deleteAdmin
};
