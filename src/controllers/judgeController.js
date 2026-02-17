const User = require("../models/User");
const Allocation = require("../models/Allocation");
const DomainJudge = require("../models/DomainJudge");
const { getScoreModel, domainCollectionMap } = require("../utils/scoreModelFactory");

const deleteScoresByFilter = async (filter) => {
  const collections = Object.keys(domainCollectionMap);
  for (const domainKey of collections) {
    const Score = getScoreModel(domainKey);
    await Score.deleteMany(filter);
  }
};

const listJudges = async (req, res) => {
  const judges = await User.find({ role: "judge" }).select("name judgeId judgeType createdAt");
  return res.json(judges);
};

const getJudge = async (req, res) => {
  const judge = await User.findById(req.params.id).select("name judgeId role judgeType");
  if (!judge || judge.role !== "judge") {
    return res.status(404).json({ message: "Judge not found" });
  }
  return res.json(judge);
};

const updateJudge = async (req, res) => {
  const judge = await User.findById(req.params.id);
  if (!judge || judge.role !== "judge") {
    return res.status(404).json({ message: "Judge not found" });
  }
  const { name, judgeId, judgeType } = req.body;
  if (name) judge.name = name;
  if (judgeId) judge.judgeId = judgeId;
  if (judgeType) judge.judgeType = judgeType;
  await judge.save();
  return res.json({ id: judge._id, name: judge.name, judgeId: judge.judgeId, judgeType: judge.judgeType });
};

const deleteJudge = async (req, res) => {
  const judge = await User.findById(req.params.id);
  if (!judge || judge.role !== "judge") {
    return res.status(404).json({ message: "Judge not found" });
  }
  await Allocation.deleteMany({ judge: judge._id });
  await DomainJudge.deleteMany({ judge: judge._id });
  await deleteScoresByFilter({ judge: judge._id });
  await judge.deleteOne();
  return res.json({ message: "Judge deleted" });
};

const createJudgesBulk = async (req, res) => {
  const payload = Array.isArray(req.body) ? req.body : req.body.judges;
  if (!Array.isArray(payload) || !payload.length) {
    return res.status(400).json({ message: "judges array is required" });
  }

  const validJudges = payload.filter((judge) => judge && judge.name && judge.judgeId);
  if (!validJudges.length) {
    return res.status(400).json({ message: "No valid judges provided" });
  }

  const judgeIds = validJudges.map((judge) => judge.judgeId);
  const existingJudges = await User.find({ role: "judge", judgeId: { $in: judgeIds } }).select("judgeId");
  const existingSet = new Set(existingJudges.map((judge) => judge.judgeId));

  const toCreate = validJudges
    .filter((judge) => !existingSet.has(judge.judgeId))
    .map((judge) => {
      const match = judge.judgeId?.match(/\d+/);
      const numericId = match ? Number(match[0]) : 0;
      const inferredType = numericId >= 11 ? "External" : "Internal";
      return {
        name: judge.name,
        judgeId: judge.judgeId,
        role: "judge",
        judgeType: judge.judgeType || inferredType
      };
    });

  if (!toCreate.length) {
    return res.json({ created: 0, skipped: validJudges.length });
  }

  const created = await User.insertMany(toCreate, { ordered: false });
  return res.status(201).json({ created: created.length, skipped: validJudges.length - created.length });
};

const deleteAllJudges = async (req, res) => {
  const result = await User.deleteMany({ role: "judge" });
  await Allocation.deleteMany({});
  await DomainJudge.deleteMany({});
  await deleteScoresByFilter({});
  return res.json({ message: "Judges deleted", deletedCount: result.deletedCount });
};

module.exports = {
  createJudgesBulk,
  listJudges,
  getJudge,
  updateJudge,
  deleteJudge,
  deleteAllJudges
};
