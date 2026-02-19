const RoundOneResult = require("../models/RoundOneResult");
const Team = require("../models/Team");
const SelectiveAllocation = require("../models/SelectiveAllocation");
const { DOMAINS } = require("../config/constants");
const { getScoreModel } = require("../utils/scoreModelFactory");

const buildTeamTotals = async (scores, domainKey) => {
  const teamMap = new Map();
  
  // Check if this domain has selective allocation with Slot 1
  const slot1Allocation = await SelectiveAllocation.findOne({ domainKey, slot: 1 });
  let slot1TeamIds = new Set();
  let slot1JudgeCount = 1;
  
  if (slot1Allocation) {
    slot1TeamIds = new Set(slot1Allocation.teams.map(t => t.toString()));
    slot1JudgeCount = slot1Allocation.judges.length;
  }
  
  scores.forEach((score) => {
    if (!teamMap.has(score.teamId)) {
      teamMap.set(score.teamId, {
        domainKey,
        teamId: score.teamId,
        teamName: score.teamName,
        totalScore: 0,
        innovationCreativityScore: 0,
        marketImpactPotentialScore: 0,
        scoreCount: 0,
        isSlot1: false,
        judgeCount: 1
      });
    }
    const entry = teamMap.get(score.teamId);
    entry.totalScore += score.total || 0;
    entry.innovationCreativityScore += score.innovationCreativity || 0;
    entry.marketImpactPotentialScore += score.marketImpactPotential || 0;
    entry.scoreCount++;
  });
  
  // Mark Slot 1 teams and set their judge count
  const teamScores = Array.from(teamMap.values());
  if (slot1Allocation) {
    const Score = getScoreModel(domainKey);
    for (const teamScore of teamScores) {
      const team = await Team.findOne({ teamId: teamScore.teamId });
      if (team && slot1TeamIds.has(team._id.toString())) {
        teamScore.isSlot1 = true;
        teamScore.judgeCount = slot1JudgeCount;
        // Average the scores for Slot 1 teams
        teamScore.totalScore = teamScore.totalScore / slot1JudgeCount;
        teamScore.innovationCreativityScore = teamScore.innovationCreativityScore / slot1JudgeCount;
        teamScore.marketImpactPotentialScore = teamScore.marketImpactPotentialScore / slot1JudgeCount;
      }
    }
  }
  
  return teamScores;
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

    const teams = (await buildTeamTotals(scores, domainKey)).sort(sortTeams);
    
    // Only take top 3 teams per domain
    const top3Teams = teams.slice(0, 3);
    
    const teamIds = top3Teams.map((team) => team.teamId);
    const teamDocs = await Team.find({ teamId: { $in: teamIds } }).select(
      "teamId problemStatement ideaDescription"
    );
    const problemMap = new Map(teamDocs.map((team) => [team.teamId, team.problemStatement]));
    const ideaMap = new Map(teamDocs.map((team) => [team.teamId, team.ideaDescription]));
    top3Teams.forEach((team, index) => {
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

const exportRoundOneExcel = async (req, res) => {
  const results = await RoundOneResult.find({}).sort({ domainKey: 1, rank: 1 }).lean();
  if (!results.length) {
    return res.status(404).json({ message: 'No round-one results available. Run calculation first.' });
  }

  const Excel = require('exceljs');
  const wb = new Excel.Workbook();
  const ws = wb.addWorksheet('Top3');

  ws.columns = [
    { header: 'domainKey', key: 'domainKey', width: 30 },
    { header: 'rank', key: 'rank', width: 6 },
    { header: 'teamId', key: 'teamId', width: 16 },
    { header: 'teamName', key: 'teamName', width: 30 },
    { header: 'totalScore', key: 'totalScore', width: 12 },
    { header: 'innovationCreativityScore', key: 'innovationCreativityScore', width: 18 },
    { header: 'marketImpactPotentialScore', key: 'marketImpactPotentialScore', width: 18 },
    { header: 'teamProblemStatement', key: 'teamProblemStatement', width: 50 },
    { header: 'teamIdeaDescription', key: 'teamIdeaDescription', width: 50 }
  ];

  results.forEach((r) => {
    ws.addRow({
      domainKey: r.domainKey,
      rank: r.rank,
      teamId: r.teamId,
      teamName: r.teamName,
      totalScore: r.totalScore,
      innovationCreativityScore: r.innovationCreativityScore,
      marketImpactPotentialScore: r.marketImpactPotentialScore,
      teamProblemStatement: r.teamProblemStatement || r.teamProblemStatement,
      teamIdeaDescription: r.teamIdeaDescription || r.teamIdeaDescription
    });
  });

  // also add a simple aggregated sheet
  const ws2 = wb.addWorksheet('All Top3 Aggregated');
  ws2.columns = ws.columns;
  results.forEach((r) => ws2.addRow({
    domainKey: r.domainKey,
    rank: r.rank,
    teamId: r.teamId,
    teamName: r.teamName,
    totalScore: r.totalScore,
    innovationCreativityScore: r.innovationCreativityScore,
    marketImpactPotentialScore: r.marketImpactPotentialScore,
    teamProblemStatement: r.teamProblemStatement,
    teamIdeaDescription: r.teamIdeaDescription
  }));

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="round1_top3.xlsx"');

  await wb.xlsx.write(res);
  res.end();
};

module.exports = {
  calculateRoundOneResults,
  listRoundOneResults,
  getRoundOneStatus,
  exportRoundOneExcel
};