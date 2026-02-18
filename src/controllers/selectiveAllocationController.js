const SelectiveAllocation = require("../models/SelectiveAllocation");
const Allocation = require("../models/Allocation");
const DomainJudge = require("../models/DomainJudge");
const Team = require("../models/Team");
const User = require("../models/User");
const { getScoreModel } = require("../utils/scoreModelFactory");

// Set up selective allocation for a domain (Slot 1 and Slot 2)
const setupSelectiveAllocation = async (req, res) => {
  const { domainKey, slot1Teams, slot1Judges, slot2Judges } = req.body;

  // Validate domain
  const teams = await Team.find({ domainKey });
  if (!teams.length) {
    return res.status(404).json({ message: "No teams found for this domain" });
  }

  // Validate slot 1 teams (must be team IDs)
  const slot1TeamDocs = await Team.find({ teamId: { $in: slot1Teams }, domainKey });
  if (slot1TeamDocs.length !== slot1Teams.length) {
    return res.status(400).json({ message: "Some teams in slot1Teams not found" });
  }

  // Validate slot 1 judges (must be judge IDs)
  const slot1JudgeDocs = await User.find({ judgeId: { $in: slot1Judges }, role: "judge" });
  if (slot1JudgeDocs.length !== slot1Judges.length) {
    return res.status(400).json({ message: "Some judges in slot1Judges not found" });
  }

  // Validate slot 2 judges (must be judge IDs)
  const slot2JudgeDocs = await User.find({ judgeId: { $in: slot2Judges }, role: "judge" });
  if (slot2JudgeDocs.length !== slot2Judges.length) {
    return res.status(400).json({ message: "Some judges in slot2Judges not found" });
  }

  // Get remaining teams for slot 2
  const slot1TeamIds = slot1TeamDocs.map(t => t._id.toString());
  const slot2TeamDocs = teams.filter(t => !slot1TeamIds.includes(t._id.toString()));

  // Clear existing selective allocations for this domain
  await SelectiveAllocation.deleteMany({ domainKey });
  
  // Clear existing regular allocations for this domain
  await Allocation.deleteMany({ domainKey });

  // Create Slot 1 selective allocation (multiple judges, same teams)
  const slot1Allocation = await SelectiveAllocation.create({
    domainKey,
    slot: 1,
    judges: slot1JudgeDocs.map(j => j._id),
    teams: slot1TeamDocs.map(t => t._id)
  });

  // Create Slot 2 selective allocation (single judge per team)
  const slot2Allocation = await SelectiveAllocation.create({
    domainKey,
    slot: 2,
    judges: slot2JudgeDocs.map(j => j._id),
    teams: slot2TeamDocs.map(t => t._id)
  });

  // Create regular allocations for Slot 1 (all judges to all teams)
  const slot1Allocations = [];
  for (const judge of slot1JudgeDocs) {
    for (const team of slot1TeamDocs) {
      slot1Allocations.push({
        judge: judge._id,
        team: team._id,
        domainKey
      });
    }
  }
  await Allocation.insertMany(slot1Allocations);

  // Create regular allocations for Slot 2 (round-robin distribution)
  const slot2Allocations = slot2TeamDocs.map((team, index) => ({
    judge: slot2JudgeDocs[index % slot2JudgeDocs.length]._id,
    team: team._id,
    domainKey
  }));
  await Allocation.insertMany(slot2Allocations);

  return res.json({
    message: "Selective allocation setup complete",
    slot1: {
      judges: slot1Judges.length,
      teams: slot1TeamDocs.length,
      totalAllocations: slot1Allocations.length
    },
    slot2: {
      judges: slot2Judges.length,
      teams: slot2TeamDocs.length,
      totalAllocations: slot2Allocations.length
    }
  });
};

// Get selective allocation details for a domain
const getSelectiveAllocation = async (req, res) => {
  const { domainKey } = req.params;

  const allocations = await SelectiveAllocation.find({ domainKey })
    .populate("judges", "name judgeId")
    .populate("teams", "name teamId problemStatement")
    .sort({ slot: 1 });

  if (!allocations.length) {
    return res.status(404).json({ message: "No selective allocation found for this domain" });
  }

  return res.json(allocations);
};

// Get averaged scores for Slot 1 teams
const getSlot1AveragedScores = async (req, res) => {
  const { domainKey } = req.params;

  const slot1Allocation = await SelectiveAllocation.findOne({ domainKey, slot: 1 })
    .populate("judges", "name judgeId")
    .populate("teams", "name teamId problemStatement");

  if (!slot1Allocation) {
    return res.status(404).json({ message: "No Slot 1 allocation found for this domain" });
  }

  const Score = getScoreModel(domainKey);
  const teamScores = [];

  for (const team of slot1Allocation.teams) {
    const scores = await Score.find({ team: team._id });
    
    if (scores.length === 0) {
      teamScores.push({
        team: {
          _id: team._id,
          name: team.name,
          teamId: team.teamId,
          problemStatement: team.problemStatement
        },
        averageScore: null,
        scoresCount: 0,
        judgesScored: 0,
        totalJudges: slot1Allocation.judges.length,
        status: "pending"
      });
      continue;
    }

    // Calculate average of all scores for this team
    const totalScore = scores.reduce((sum, score) => sum + score.total, 0);
    const averageScore = totalScore / slot1Allocation.judges.length;

    teamScores.push({
      team: {
        _id: team._id,
        name: team.name,
        teamId: team.teamId,
        problemStatement: team.problemStatement
      },
      averageScore: parseFloat(averageScore.toFixed(2)),
      scoresCount: scores.length,
      judgesScored: scores.length,
      totalJudges: slot1Allocation.judges.length,
      status: scores.length === slot1Allocation.judges.length ? "complete" : "partial",
      individualScores: scores.map(s => ({
        judge: s.judgeName,
        judgeId: s.judgeId,
        total: s.total
      }))
    });
  }

  return res.json({
    domainKey,
    slot: 1,
    judges: slot1Allocation.judges,
    teamScores: teamScores.sort((a, b) => (b.averageScore || 0) - (a.averageScore || 0))
  });
};

// Delete selective allocation for a domain
const deleteSelectiveAllocation = async (req, res) => {
  const { domainKey } = req.params;

  const result = await SelectiveAllocation.deleteMany({ domainKey });
  
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "No selective allocation found for this domain" });
  }

  return res.json({ 
    message: "Selective allocation deleted",
    deletedCount: result.deletedCount
  });
};

module.exports = {
  setupSelectiveAllocation,
  getSelectiveAllocation,
  getSlot1AveragedScores,
  deleteSelectiveAllocation
};
