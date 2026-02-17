const Allocation = require("../models/Allocation");
const Team = require("../models/Team");

const redistributeTeams = async (domainKey, judgeIds) => {
  const teams = await Team.find({ domainKey }).sort({ createdAt: 1 });
  if (!teams.length) {
    return [];
  }
  await Allocation.deleteMany({ domainKey });

  const allocations = teams.map((team, index) => ({
    judge: judgeIds[index % judgeIds.length],
    team: team._id,
    domainKey
  }));

  return Allocation.insertMany(allocations);
};

const allocateTeamToLeastLoadedJudge = async (domainKey, judgeIds, teamId) => {
  if (!judgeIds.length) {
    return null;
  }

  const counts = await Promise.all(
    judgeIds.map(async (judgeId) => ({
      judgeId,
      count: await Allocation.countDocuments({ domainKey, judge: judgeId })
    }))
  );

  counts.sort((a, b) => a.count - b.count);
  const selectedJudge = counts[0].judgeId;

  return Allocation.create({ judge: selectedJudge, team: teamId, domainKey });
};

module.exports = {
  redistributeTeams,
  allocateTeamToLeastLoadedJudge
};
