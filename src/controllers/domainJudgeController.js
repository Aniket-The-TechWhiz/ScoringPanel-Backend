const DomainJudge = require("../models/DomainJudge");
const User = require("../models/User");
const { redistributeTeams } = require("../utils/allocator");

const setDomainJudges = async (req, res) => {
  const { domainKey, judgeIds } = req.body;

  const judges = await User.find({ role: "judge", judgeId: { $in: judgeIds } });
  if (judges.length !== judgeIds.length) {
    return res.status(400).json({ message: "One or more judges not found" });
  }

  await DomainJudge.deleteMany({ domainKey });
  const assignments = await DomainJudge.insertMany(
    judges.map((judge) => ({ domainKey, judge: judge._id }))
  );

  await redistributeTeams(
    domainKey,
    assignments.map((assignment) => assignment.judge)
  );

  return res.json({ message: "Judges assigned and teams distributed", count: assignments.length });
};

const listDomainJudges = async (req, res) => {
  const { domainKey } = req.params;
  const assignments = await DomainJudge.find({ domainKey }).populate("judge", "name judgeId");
  return res.json(assignments);
};

module.exports = {
  setDomainJudges,
  listDomainJudges
};
