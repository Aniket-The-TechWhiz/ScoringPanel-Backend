const RoundOneResult = require("../models/RoundOneResult");
const Team = require("../models/Team");
const { DOMAINS } = require("../config/constants");
const { getScoreModel } = require("../utils/scoreModelFactory");

const buildTeamTotals = (scores, domainKey) => {
  const teamMap = new Map();
  scores.forEach((score) => {
    if (!teamMap.has(score.teamId)) {
      teamMap.set(score.teamId, {
        domainKey,
        teamId: score.teamId,
        teamName: score.teamName,
        totalScore: 0,
        innovationCreativityScore: 0,
        marketImpactPotentialScore: 0
      });
    }
    const entry = teamMap.get(score.teamId);
    entry.totalScore += score.total || 0;
    entry.innovationCreativityScore += score.innovationCreativity || 0;
    entry.marketImpactPotentialScore += score.marketImpactPotential || 0;
  });
  return Array.from(teamMap.values());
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

const calculateRoundOneResults = async (req, res) => {
  const results = [];

  for (const domain of DOMAINS) {
    const domainKey = domain.key;
    const Score = getScoreModel(domainKey);
    const scores = await Score.find().select(
      "teamId teamName total innovationCreativity marketImpactPotential"
    );

    if (!scores.length) {
      continue;
    }

    const teams = buildTeamTotals(scores, domainKey).sort(sortTeams);
    const teamIds = teams.map((team) => team.teamId);
    const teamDocs = await Team.find({ teamId: { $in: teamIds } }).select(
      "teamId problemStatement ideaDescription"
    );
    const problemMap = new Map(teamDocs.map((team) => [team.teamId, team.problemStatement]));
    const ideaMap = new Map(teamDocs.map((team) => [team.teamId, team.ideaDescription]));
    teams.forEach((team, index) => {
      results.push({
        ...team,
        teamProblemStatement: problemMap.get(team.teamId),
        teamIdeaDescription: ideaMap.get(team.teamId),
        rank: index + 1
      });
    });
  }

  await RoundOneResult.deleteMany({});
  if (results.length) {
    await RoundOneResult.insertMany(results, { ordered: true });
  }

  return res.json({ count: results.length, results });
};

const listRoundOneResults = async (req, res) => {
  const { domainKey } = req.query;
  
  // If domainKey provided, return detailed scores with judge info
  if (domainKey) {
    const Score = getScoreModel(domainKey);
    const scores = await Score.find()
      .select("teamId teamName judgeName judgeId teamProblemStatement problemIdentification innovationCreativity feasibilityPracticality marketImpactPotential technologyDomainRelevance pitchDeliveryQA bonus total")
      .sort({ teamName: 1, judgeName: 1 })
      .lean();

    if (scores.length === 0) {
      return res.json([]);
    }

    // Fetch problem statements if missing
    const missingTeams = scores.filter(s => !s.teamProblemStatement);
    if (missingTeams.length) {
      const teamIds = [...new Set(missingTeams.map(s => s.teamId))];
      const teams = await Team.find({ teamId: { $in: teamIds } }).select("teamId problemStatement");
      const problemMap = new Map(teams.map(t => [t.teamId, t.problemStatement]));
      scores.forEach(s => {
        if (!s.teamProblemStatement) s.teamProblemStatement = problemMap.get(s.teamId);
      });
    }

    return res.json(scores);
  }

  // Otherwise return aggregated results (for overall rankings)
  const filter = {};
  const results = await RoundOneResult.find(filter)
    .sort({ domainKey: 1, rank: 1, totalScore: -1 })
    .lean();

  const missing = results.filter(r => !r.teamProblemStatement || !r.teamIdeaDescription);
  if (missing.length) {
    const teamIds = [...new Set(missing.map(r => r.teamId))];
    const teams = await Team.find({ teamId: { $in: teamIds } }).select(
      "teamId problemStatement ideaDescription"
    );
    const problemMap = new Map(teams.map(t => [t.teamId, t.problemStatement]));
    const ideaMap = new Map(teams.map(t => [t.teamId, t.ideaDescription]));
    results.forEach(r => {
      if (!r.teamProblemStatement) r.teamProblemStatement = problemMap.get(r.teamId);
      if (!r.teamIdeaDescription) r.teamIdeaDescription = ideaMap.get(r.teamId);
    });
  }

  return res.json(results);
};

const getRoundOneStatus = async (req, res) => {
  const count = await RoundOneResult.countDocuments({});
  return res.json({ calculated: count > 0, count });
};

module.exports = {
  calculateRoundOneResults,
  listRoundOneResults,
  getRoundOneStatus
};