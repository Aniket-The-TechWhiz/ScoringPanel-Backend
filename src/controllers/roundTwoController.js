const RoundOneResult = require("../models/RoundOneResult");
const RoundTwoResult = require("../models/RoundTwoResult");
const RoundTwoAllocation = require("../models/RoundTwoAllocation");
const Team = require("../models/Team");
const User = require("../models/User");
const { getScoreModel } = require("../utils/scoreModelFactory");

const buildTeamAverageScores = (scores) => {
  const teamMap = new Map();
  scores.forEach((score) => {
    if (!teamMap.has(score.teamId)) {
      teamMap.set(score.teamId, {
        teamId: score.teamId,
        teamName: score.teamName,
        domainKey: score.domainKey,
        judgeMap: new Map()
      });
    }
    const teamEntry = teamMap.get(score.teamId);
    if (!teamEntry.judgeMap.has(score.judgeId)) {
      teamEntry.judgeMap.set(score.judgeId, {
        problemIdentification: 0,
        innovationCreativity: 0,
        feasibilityPracticality: 0,
        marketImpactPotential: 0,
        technologyDomainRelevance: 0,
        pitchDeliveryQA: 0,
        bonus: 0,
        total: 0
      });
    }
    const judgeEntry = teamEntry.judgeMap.get(score.judgeId);
    judgeEntry.problemIdentification += score.problemIdentification;
    judgeEntry.innovationCreativity += score.innovationCreativity;
    judgeEntry.feasibilityPracticality += score.feasibilityPracticality;
    judgeEntry.marketImpactPotential += score.marketImpactPotential;
    judgeEntry.technologyDomainRelevance += score.technologyDomainRelevance;
    judgeEntry.pitchDeliveryQA += score.pitchDeliveryQA;
    judgeEntry.bonus += score.bonus || 0;
    judgeEntry.total += score.total;
  });

  return Array.from(teamMap.values()).map((team) => {
    const judgeEntries = Array.from(team.judgeMap.values());
    const judgeCountScored = judgeEntries.length || 0;
    const sumInnovation = judgeEntries.reduce((sum, j) => sum + j.innovationCreativity, 0);
    const sumImpact = judgeEntries.reduce((sum, j) => sum + j.marketImpactPotential, 0);
    const sumTotal = judgeEntries.reduce((sum, j) => sum + j.total, 0);

    return {
      teamId: team.teamId,
      teamName: team.teamName,
      domainKey: team.domainKey,
      sumTotal,
      judgeCountScored,
      totalScore: sumTotal / (judgeCountScored || 1),
      innovationCreativityScore: sumInnovation / (judgeCountScored || 1),
      marketImpactPotentialScore: sumImpact / (judgeCountScored || 1)
    };
  });
};

const sortTeams = (a, b) => {
  if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
  if (b.innovationCreativityScore !== a.innovationCreativityScore) {
    return b.innovationCreativityScore - a.innovationCreativityScore;
  }
  if (b.marketImpactPotentialScore !== a.marketImpactPotentialScore) {
    return b.marketImpactPotentialScore - a.marketImpactPotentialScore;
  }
  return a.teamId.localeCompare(b.teamId);
};

const setupRoundTwo = async (req, res) => {
  try {
    const { judgeIds } = req.body;

    if (!judgeIds || !Array.isArray(judgeIds) || judgeIds.length === 0) {
      return res.status(400).json({ message: "At least one judge ID is required for Round 2" });
    }

    const judges = await User.find({ judgeId: { $in: judgeIds }, role: "judge" });
    if (judges.length !== judgeIds.length) {
      return res.status(404).json({ message: "One or more judges not found" });
    }

    const roundOneResults = await RoundOneResult.find({ rank: { $lte: 3 } })
      .sort({ domainKey: 1, rank: 1 });
    if (roundOneResults.length === 0) {
      return res.status(400).json({ message: "No Round 1 results found. Calculate Round 1 first." });
    }

    const qualified15Teams = roundOneResults;
    const qualifiedTeamIds = qualified15Teams.map((team) => team.teamId);
    const teamDocs = await Team.find({ teamId: { $in: qualifiedTeamIds } }).select("teamId");
    const teamMap = new Map(teamDocs.map((team) => [team.teamId, team]));
    const missingTeams = qualifiedTeamIds.filter((teamId) => !teamMap.has(teamId));
    if (missingTeams.length) {
      return res.status(400).json({
        message: "Some qualified teams are missing in Teams collection",
        missingTeamIds: missingTeams
      });
    }

    await RoundTwoAllocation.deleteMany({});
    const allocations = [];
    for (const team of qualified15Teams) {
      const teamDoc = teamMap.get(team.teamId);
      for (const judge of judges) {
        allocations.push({
          judge: judge._id,
          judgeName: judge.name,
          judgeId: judge.judgeId,
          team: teamDoc._id,
          teamId: team.teamId
        });
      }
    }

    if (allocations.length) {
      await RoundTwoAllocation.insertMany(allocations, { ordered: false });
    }

    return res.json({
      message: "Round 2 setup complete",
      judges: judges.map((j) => ({ name: j.name, judgeId: j.judgeId })),
      teamsCount: qualified15Teams.length,
      allocationsCount: allocations.length
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Round 2 setup error:", error);
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

const calculateRoundTwoResults = async (req, res) => {
  const RoundTwoScore = getScoreModel("round_two");
  const scores = await RoundTwoScore.find().select(
    "teamId teamName domainKey judgeId total innovationCreativity marketImpactPotential problemIdentification feasibilityPracticality technologyDomainRelevance pitchDeliveryQA bonus"
  );

  if (!scores.length) {
    return res.status(400).json({ message: "No Round 2 scores found" });
  }

  const computed = buildTeamAverageScores(scores);

  // Determine allocated judge counts per team (use RoundTwoAllocation)
  const allTeamIds = computed.map(t => t.teamId);
  const allocations = await RoundTwoAllocation.find({ teamId: { $in: allTeamIds } }).select('teamId judgeId');
  const allocationCountMap = new Map();
  allocations.forEach(a => {
    allocationCountMap.set(a.teamId, (allocationCountMap.get(a.teamId) || 0) + 1);
  });

  // Recompute averages dividing by allocated judge count (even if some judges didn't score)
  const teams = computed.map(t => {
    const allocatedCount = allocationCountMap.get(t.teamId) || t.judgeCountScored || 1;
    return {
      ...t,
      judgeCount: allocatedCount,
      totalScore: t.sumTotal / allocatedCount,
      innovationCreativityScore: (t.innovationCreativityScore * (t.judgeCountScored || 1)) / allocatedCount,
      marketImpactPotentialScore: (t.marketImpactPotentialScore * (t.judgeCountScored || 1)) / allocatedCount
    };
  }).sort(sortTeams);
  const teamIds = teams.map((team) => team.teamId);
  const teamDocs = await Team.find({ teamId: { $in: teamIds } }).select(
    "teamId problemStatement ideaDescription teamMembers"
  );
  const problemMap = new Map(teamDocs.map((team) => [team.teamId, team.problemStatement]));
  const ideaMap = new Map(teamDocs.map((team) => [team.teamId, team.ideaDescription]));
  const membersMap = new Map(teamDocs.map((team) => [team.teamId, team.teamMembers]));

  const results = teams.map((team, index) => ({
    ...team,
    teamProblemStatement: problemMap.get(team.teamId),
    teamIdeaDescription: ideaMap.get(team.teamId),
    teamMembers: membersMap.get(team.teamId) || [],
    rank: index + 1
  }));

  await RoundTwoResult.deleteMany({});
  if (results.length) {
    await RoundTwoResult.insertMany(results, { ordered: true });
  }

  return res.json({ count: results.length, results });
};

const listRoundTwoResults = async (req, res) => {
  const results = await RoundTwoResult.find().sort({ rank: 1, totalScore: -1 });
  return res.json(results);
};

const listRoundTwoAllocations = async (req, res) => {
  const { judgeId } = req.query;
  let filter = {};
  if (req.user?.role === "judge") {
    filter = { judgeId: req.user.judgeId };
  } else if (judgeId) {
    filter = { judgeId };
  }
  const allocations = await RoundTwoAllocation.find(filter)
    .populate("team", "name problemStatement ideaDescription domainKey")
    .sort({ createdAt: -1 });
  return res.json(allocations);
};

const exportRoundTwoResults = async (req, res) => {
  const RoundTwoScore = getScoreModel("round_two");
  const scores = await RoundTwoScore.find().select(
    "teamId teamName domainKey judgeId total"
  );

  if (!scores.length) {
    return res.status(400).json({ message: "No Round 2 scores found" });
  }

  const computed = buildTeamAverageScores(scores);
  const allTeamIds = computed.map(t => t.teamId);
  const allocations = await RoundTwoAllocation.find({ teamId: { $in: allTeamIds } }).select('teamId judgeId');
  const allocationCountMap = new Map();
  allocations.forEach(a => {
    allocationCountMap.set(a.teamId, (allocationCountMap.get(a.teamId) || 0) + 1);
  });

  const { DOMAINS } = require('../config/constants');
  const csvRows = [];
  csvRows.push(['Domain', 'Team Name', 'Average Score', 'Total Score', 'Allocated Judges'].join(','));

  computed.forEach(t => {
    const allocated = allocationCountMap.get(t.teamId) || t.judgeCountScored || 1;
    const avg = (t.sumTotal / allocated).toFixed(2);
    const total = t.sumTotal.toFixed(2);
    const domainName = (DOMAINS.find(d => d.key === t.domainKey) || {}).name || t.domainKey;
    csvRows.push([`"${domainName}"`, `"${t.teamName}"`, avg, total, allocated].join(','));
  });

  const csv = csvRows.join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="round2_results.csv"');
  return res.send(csv);
};

module.exports = {
  setupRoundTwo,
  calculateRoundTwoResults,
  listRoundTwoResults,
  listRoundTwoAllocations,
  exportRoundTwoResults
};
