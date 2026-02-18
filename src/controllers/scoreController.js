const Allocation = require("../models/Allocation");
const RoundTwoAllocation = require("../models/RoundTwoAllocation");
const Team = require("../models/Team");
const User = require("../models/User");
const { DOMAINS } = require("../config/constants");
const { getScoreModel } = require("../utils/scoreModelFactory");

const buildTotal = (payload) =>
  payload.problemIdentification +
  payload.innovationCreativity +
  payload.feasibilityPracticality +
  payload.marketImpactPotential +
  payload.technologyDomainRelevance +
  payload.pitchDeliveryQA +
  (payload.bonus || 0);

const createScore = async (req, res) => {
  const { teamId, domainKey } = req.body;
  const team = await Team.findOne({ teamId });
  if (!team) {
    return res.status(404).json({ message: "Team not found" });
  }
  if (team.domainKey !== domainKey) {
    return res.status(400).json({ message: "Team domain does not match" });
  }
  const allocation = await Allocation.findOne({ judge: req.user._id, team: team._id, domainKey });
  if (!allocation) {
    return res.status(403).json({ message: "Team not assigned to this judge" });
  }

  const Score = getScoreModel(domainKey);
  const existing = await Score.findOne({ judge: req.user._id, team: team._id });
  if (existing) {
    return res.status(409).json({ message: "Score already submitted" });
  }

  const total = buildTotal(req.body);
  const score = await Score.create({
    judge: req.user._id,
    judgeName: req.user.name,
    judgeId: req.user.judgeId,
    team: team._id,
    teamName: team.name,
    teamId: team.teamId,
    teamProblemStatement: team.problemStatement,
    domainKey,
    problemIdentification: req.body.problemIdentification,
    innovationCreativity: req.body.innovationCreativity,
    feasibilityPracticality: req.body.feasibilityPracticality,
    marketImpactPotential: req.body.marketImpactPotential,
    technologyDomainRelevance: req.body.technologyDomainRelevance,
    pitchDeliveryQA: req.body.pitchDeliveryQA,
    bonus: req.body.bonus || 0,
    total
  });

  return res.status(201).json(score);
};

const createScoresBulk = async (req, res) => {
  const payload = Array.isArray(req.body) ? req.body : req.body.scores;
  if (!Array.isArray(payload) || !payload.length) {
    return res.status(400).json({ message: "scores array is required" });
  }

  const teamIds = [...new Set(payload.map((item) => item.teamId))];
  const teams = await Team.find({ teamId: { $in: teamIds } });
  const teamMap = new Map(teams.map((team) => [team.teamId, team]));

  const allocationTeams = await Allocation.find({
    judge: req.user._id,
    team: { $in: teams.map((team) => team._id) }
  }).select("team");
  const allocationSet = new Set(allocationTeams.map((item) => item.team.toString()));

  const domainTeamsMap = new Map();
  payload.forEach((item) => {
    if (!domainTeamsMap.has(item.domainKey)) {
      domainTeamsMap.set(item.domainKey, new Set());
    }
    const team = teamMap.get(item.teamId);
    if (team) {
      domainTeamsMap.get(item.domainKey).add(team._id.toString());
    }
  });

  const existingMap = new Map();
  for (const [domainKey, teamSet] of domainTeamsMap.entries()) {
    const Score = getScoreModel(domainKey);
    const existingScores = await Score.find({
      judge: req.user._id,
      team: { $in: Array.from(teamSet) }
    }).select("team");
    existingMap.set(
      domainKey,
      new Set(existingScores.map((score) => score.team.toString()))
    );
  }

  const toCreateByDomain = new Map();
  const result = { created: 0, skipped: 0, errors: [] };

  payload.forEach((item, index) => {
    const team = teamMap.get(item.teamId);
    if (!team) {
      result.errors.push({ index, teamId: item.teamId, message: "Team not found" });
      return;
    }
    if (team.domainKey !== item.domainKey) {
      result.errors.push({ index, teamId: item.teamId, message: "Team domain does not match" });
      return;
    }
    if (!allocationSet.has(team._id.toString())) {
      result.errors.push({ index, teamId: item.teamId, message: "Team not assigned to this judge" });
      return;
    }

    const existingSet = existingMap.get(item.domainKey) || new Set();
    if (existingSet.has(team._id.toString())) {
      result.skipped += 1;
      return;
    }

    const total = buildTotal(item);
    if (!toCreateByDomain.has(item.domainKey)) {
      toCreateByDomain.set(item.domainKey, []);
    }
    toCreateByDomain.get(item.domainKey).push({
      judge: req.user._id,
      judgeName: req.user.name,
      judgeId: req.user.judgeId,
      team: team._id,
      teamName: team.name,
      teamId: team.teamId,
      teamProblemStatement: team.problemStatement,
      domainKey: item.domainKey,
      problemIdentification: item.problemIdentification,
      innovationCreativity: item.innovationCreativity,
      feasibilityPracticality: item.feasibilityPracticality,
      marketImpactPotential: item.marketImpactPotential,
      technologyDomainRelevance: item.technologyDomainRelevance,
      pitchDeliveryQA: item.pitchDeliveryQA,
      bonus: item.bonus || 0,
      total
    });
  });

  for (const [domainKey, docs] of toCreateByDomain.entries()) {
    if (!docs.length) continue;
    const Score = getScoreModel(domainKey);
    const created = await Score.insertMany(docs, { ordered: false });
    result.created += created.length;
  }

  return res.status(201).json(result);
};

const listMyScores = async (req, res) => {
  const { domainKey } = req.query;
  if (!domainKey) {
    return res.status(400).json({ message: "domainKey is required" });
  }
  const Score = getScoreModel(domainKey);
  const scores = await Score.find({ judge: req.user._id })
    .populate("team", "problemStatement")
    .sort({ createdAt: -1 })
    .lean();
  const response = scores.map((score) => {
    const teamProblemStatement = score.teamProblemStatement || score.team?.problemStatement;
    const { team, ...rest } = score;
    return { ...rest, teamProblemStatement };
  });
  return res.json(response);
};

const listScoresForTeam = async (req, res) => {
  const { domainKey } = req.query;
  const { teamId } = req.params;
  if (!domainKey) {
    return res.status(400).json({ message: "domainKey is required" });
  }
  const Score = getScoreModel(domainKey);
  const scores = await Score.find({ teamId })
    .populate("team", "problemStatement")
    .sort({ createdAt: -1 })
    .lean();
  const response = scores.map((score) => {
    const teamProblemStatement = score.teamProblemStatement || score.team?.problemStatement;
    const { team, ...rest } = score;
    return { ...rest, teamProblemStatement };
  });
  return res.json(response);
};

const listScores = async (req, res) => {
  const { domainKey } = req.query;
  if (!domainKey) {
    return res.status(400).json({ message: "domainKey is required" });
  }
  const Score = getScoreModel(domainKey);
  const scores = await Score.find()
    .populate("team", "problemStatement")
    .sort({ createdAt: -1 })
    .lean();
  const response = scores.map((score) => {
    const teamProblemStatement = score.teamProblemStatement || score.team?.problemStatement;
    const { team, ...rest } = score;
    return { ...rest, teamProblemStatement };
  });
  return res.json(response);
};

const listTeamsScoresByDomain = async (req, res) => {
  const { domainKey } = req.params;
  if (!domainKey) {
    return res.status(400).json({ message: "domainKey is required" });
  }
  const Score = getScoreModel(domainKey);
  const scores = await Score.find()
    .populate("team", "problemStatement")
    .sort({ createdAt: -1 });

  const grouped = new Map();
  scores.forEach((score) => {
    if (!grouped.has(score.teamId)) {
      grouped.set(score.teamId, {
        teamId: score.teamId,
        teamName: score.teamName,
        teamProblemStatement: score.teamProblemStatement || score.team?.problemStatement,
        domainKey: score.domainKey,
        scores: []
      });
    }
    grouped.get(score.teamId).scores.push({
      judgeName: score.judgeName,
      judgeId: score.judgeId,
      problemIdentification: score.problemIdentification,
      innovationCreativity: score.innovationCreativity,
      feasibilityPracticality: score.feasibilityPracticality,
      marketImpactPotential: score.marketImpactPotential,
      technologyDomainRelevance: score.technologyDomainRelevance,
      pitchDeliveryQA: score.pitchDeliveryQA,
      bonus: score.bonus,
      total: score.total,
      createdAt: score.createdAt
    });
  });

  return res.json(Array.from(grouped.values()));
};

const listRoundTwoTeamsScores = async (req, res) => {
  const RoundTwoScore = getScoreModel("round_two");
  const scores = await RoundTwoScore.find()
    .populate("team", "problemStatement ideaDescription teamMembers")
    .sort({ teamName: 1, judgeName: 1 });

  if (scores.length === 0) {
    return res.json({ teams: [] });
  }

  const grouped = new Map();
  scores.forEach((score) => {
    if (!grouped.has(score.teamId)) {
      grouped.set(score.teamId, {
        teamId: score.teamId,
        teamName: score.teamName,
        problemStatement: score.teamProblemStatement || score.team?.problemStatement || '',
        teamIdeaDescription: score.teamIdeaDescription || score.team?.ideaDescription || '',
        teamMembers: score.team?.teamMembers || [],
        domainKey: score.domainKey,
        scores: []
      });
    }
    grouped.get(score.teamId).scores.push({
      judgeName: score.judgeName,
      judgeId: score.judgeId,
      problemIdentification: score.problemIdentification,
      innovationCreativity: score.innovationCreativity,
      feasibilityPracticality: score.feasibilityPracticality,
      marketImpactPotential: score.marketImpactPotential,
      technologyDomainRelevance: score.technologyDomainRelevance,
      pitchDeliveryQA: score.pitchDeliveryQA,
      bonus: score.bonus,
      total: score.total,
      createdAt: score.createdAt
    });
  });

  return res.json({ teams: Array.from(grouped.values()) });
};

const listJudgeScoreCounts = async (req, res) => {
  const { domainKey } = req.query;

  const domainKeys = domainKey ? [domainKey] : DOMAINS.map((domain) => domain.key);
  const judgeMap = new Map();

  for (const key of domainKeys) {
    const Score = getScoreModel(key);
    const scores = await Score.find().select("judgeId judgeName teamId");
    scores.forEach((score) => {
      if (!judgeMap.has(score.judgeId)) {
        judgeMap.set(score.judgeId, {
          judgeId: score.judgeId,
          judgeName: score.judgeName,
          teamIds: new Set()
        });
      }
      judgeMap.get(score.judgeId).teamIds.add(score.teamId);
    });
  }

  const response = Array.from(judgeMap.values()).map((judge) => ({
    judgeId: judge.judgeId,
    judgeName: judge.judgeName,
    teamCount: judge.teamIds.size
  }));

  return res.json(response);
};

const createRoundTwoScore = async (req, res) => {
  const { teamId } = req.body;
  const team = await Team.findOne({ teamId });
  if (!team) {
    return res.status(404).json({ message: "Team not found" });
  }

  const allocation = await RoundTwoAllocation.findOne({
    judge: req.user._id,
    team: team._id
  });
  if (!allocation) {
    return res.status(403).json({ message: "Team not assigned to this judge for Round 2" });
  }

  const RoundTwoScore = getScoreModel("round_two");
  const existing = await RoundTwoScore.findOne({ judge: req.user._id, team: team._id });
  if (existing) {
    return res.status(409).json({ message: "Score already submitted for this team" });
  }

  const total = buildTotal(req.body);
  const score = await RoundTwoScore.create({
    judge: req.user._id,
    judgeName: req.user.name,
    judgeId: req.user.judgeId,
    team: team._id,
    teamName: team.name,
    teamId: team.teamId,
    teamProblemStatement: team.problemStatement,
    teamIdeaDescription: team.ideaDescription,
    domainKey: team.domainKey,
    problemIdentification: req.body.problemIdentification,
    innovationCreativity: req.body.innovationCreativity,
    feasibilityPracticality: req.body.feasibilityPracticality,
    marketImpactPotential: req.body.marketImpactPotential,
    technologyDomainRelevance: req.body.technologyDomainRelevance,
    pitchDeliveryQA: req.body.pitchDeliveryQA,
    bonus: req.body.bonus || 0,
    total
  });

  return res.status(201).json(score);
};

const createRoundTwoScoresBulk = async (req, res) => {
  const payload = Array.isArray(req.body) ? req.body : req.body.scores;
  if (!Array.isArray(payload) || !payload.length) {
    return res.status(400).json({ message: "scores array is required" });
  }

  const teamIds = [...new Set(payload.map((item) => item.teamId))];
  const teams = await Team.find({ teamId: { $in: teamIds } });
  const teamMap = new Map(teams.map((team) => [team.teamId, team]));

  const allocationTeams = await RoundTwoAllocation.find({
    judge: req.user._id,
    team: { $in: teams.map((team) => team._id) }
  }).select("team");
  const allocationSet = new Set(allocationTeams.map((item) => item.team.toString()));

  const existingScores = await getScoreModel("round_two").find({
    judge: req.user._id
  }).select("team");
  const existingSet = new Set(existingScores.map((score) => score.team.toString()));

  const toCreate = [];
  const result = { created: 0, skipped: 0, errors: [] };

  payload.forEach((item, index) => {
    const team = teamMap.get(item.teamId);
    if (!team) {
      result.errors.push({ index, teamId: item.teamId, message: "Team not found" });
      return;
    }
    if (!allocationSet.has(team._id.toString())) {
      result.errors.push({ index, teamId: item.teamId, message: "Team not assigned to this judge for Round 2" });
      return;
    }
    if (existingSet.has(team._id.toString())) {
      result.skipped += 1;
      return;
    }

    const total = buildTotal(item);
    toCreate.push({
      judge: req.user._id,
      judgeName: req.user.name,
      judgeId: req.user.judgeId,
      team: team._id,
      teamName: team.name,
      teamId: team.teamId,
      teamProblemStatement: team.problemStatement,
      teamIdeaDescription: team.ideaDescription,
      domainKey: team.domainKey,
      problemIdentification: item.problemIdentification,
      innovationCreativity: item.innovationCreativity,
      feasibilityPracticality: item.feasibilityPracticality,
      marketImpactPotential: item.marketImpactPotential,
      technologyDomainRelevance: item.technologyDomainRelevance,
      pitchDeliveryQA: item.pitchDeliveryQA,
      bonus: item.bonus || 0,
      total
    });
  });

  if (toCreate.length) {
    const RoundTwoScore = getScoreModel("round_two");
    const created = await RoundTwoScore.insertMany(toCreate, { ordered: false });
    result.created = created.length;
  }

  return res.status(201).json(result);
};

const createScoresBulkAllJudges = async (req, res) => {
  const payload = Array.isArray(req.body) ? req.body : req.body.scores;
  if (!Array.isArray(payload) || !payload.length) {
    return res.status(400).json({ message: "scores array is required" });
  }

  const judgeIds = [...new Set(payload.map((item) => item.judgeId))];
  const teamIds = [...new Set(payload.map((item) => item.teamId))];

  const judges = await User.find({ judgeId: { $in: judgeIds }, role: "judge" });
  const judgeMap = new Map(judges.map((judge) => [judge.judgeId, judge]));

  const teams = await Team.find({ teamId: { $in: teamIds } });
  const teamMap = new Map(teams.map((team) => [team.teamId, team]));

  const judgeIdsByDb = judges.map((judge) => judge._id);
  const teamIdsByDb = teams.map((team) => team._id);

  const allocationRows = await Allocation.find({
    judge: { $in: judgeIdsByDb },
    team: { $in: teamIdsByDb }
  }).select("judge team domainKey");
  const allocationSet = new Set(
    allocationRows.map((row) => `${row.judge.toString()}|${row.team.toString()}|${row.domainKey}`)
  );

  const roundTwoAllocationRows = await RoundTwoAllocation.find({
    judge: { $in: judgeIdsByDb },
    team: { $in: teamIdsByDb }
  }).select("judge team");
  const roundTwoAllocationSet = new Set(
    roundTwoAllocationRows.map((row) => `${row.judge.toString()}|${row.team.toString()}`)
  );

  const domainTeamMap = new Map();
  const roundTwoPairs = [];

  payload.forEach((item) => {
    const round = item.round === "Round 2" ? "Round 2" : "Round 1";
    const team = teamMap.get(item.teamId);
    if (!team) return;
    if (round === "Round 2") {
      roundTwoPairs.push(team._id.toString());
    } else {
      if (!domainTeamMap.has(item.domainKey)) {
        domainTeamMap.set(item.domainKey, new Set());
      }
      domainTeamMap.get(item.domainKey).add(team._id.toString());
    }
  });

  const existingByDomain = new Map();
  for (const [domainKey, teamSet] of domainTeamMap.entries()) {
    const Score = getScoreModel(domainKey);
    const existingScores = await Score.find({
      judge: { $in: judgeIdsByDb },
      team: { $in: Array.from(teamSet) }
    }).select("judge team");
    existingByDomain.set(
      domainKey,
      new Set(existingScores.map((score) => `${score.judge.toString()}|${score.team.toString()}`))
    );
  }

  const existingRoundTwoScores = await getScoreModel("round_two").find({
    judge: { $in: judgeIdsByDb },
    team: { $in: teamIdsByDb }
  }).select("judge team");
  const existingRoundTwoSet = new Set(
    existingRoundTwoScores.map((score) => `${score.judge.toString()}|${score.team.toString()}`)
  );

  const toCreateByDomain = new Map();
  const toCreateRoundTwo = [];
  const result = { createdRound1: 0, createdRound2: 0, skipped: 0, errors: [] };

  payload.forEach((item, index) => {
    const judge = judgeMap.get(item.judgeId);
    if (!judge) {
      result.errors.push({ index, judgeId: item.judgeId, message: "Judge not found" });
      return;
    }

    const team = teamMap.get(item.teamId);
    if (!team) {
      result.errors.push({ index, teamId: item.teamId, message: "Team not found" });
      return;
    }

    const round = item.round === "Round 2" ? "Round 2" : "Round 1";
    const domainKey = item.domainKey || team.domainKey;

    if (team.domainKey !== domainKey) {
      result.errors.push({ index, teamId: item.teamId, message: "Team domain does not match" });
      return;
    }

    if (round === "Round 2") {
      const allocationKey = `${judge._id.toString()}|${team._id.toString()}`;
      if (!roundTwoAllocationSet.has(allocationKey)) {
        result.errors.push({ index, teamId: item.teamId, message: "Team not assigned to this judge for Round 2" });
        return;
      }
      if (existingRoundTwoSet.has(allocationKey)) {
        result.skipped += 1;
        return;
      }

      const total = buildTotal(item);
      toCreateRoundTwo.push({
        judge: judge._id,
        judgeName: judge.name,
        judgeId: judge.judgeId,
        team: team._id,
        teamName: team.name,
        teamId: team.teamId,
        teamProblemStatement: team.problemStatement,
        teamIdeaDescription: team.ideaDescription,
        domainKey,
        problemIdentification: item.problemIdentification,
        innovationCreativity: item.innovationCreativity,
        feasibilityPracticality: item.feasibilityPracticality,
        marketImpactPotential: item.marketImpactPotential,
        technologyDomainRelevance: item.technologyDomainRelevance,
        pitchDeliveryQA: item.pitchDeliveryQA,
        bonus: item.bonus || 0,
        total
      });
      return;
    }

    const allocationKey = `${judge._id.toString()}|${team._id.toString()}|${domainKey}`;
    if (!allocationSet.has(allocationKey)) {
      result.errors.push({ index, teamId: item.teamId, message: "Team not assigned to this judge" });
      return;
    }

    const existingSet = existingByDomain.get(domainKey) || new Set();
    const existingKey = `${judge._id.toString()}|${team._id.toString()}`;
    if (existingSet.has(existingKey)) {
      result.skipped += 1;
      return;
    }

    const total = buildTotal(item);
    if (!toCreateByDomain.has(domainKey)) {
      toCreateByDomain.set(domainKey, []);
    }
    toCreateByDomain.get(domainKey).push({
      judge: judge._id,
      judgeName: judge.name,
      judgeId: judge.judgeId,
      team: team._id,
      teamName: team.name,
      teamId: team.teamId,
      teamProblemStatement: team.problemStatement,
      domainKey,
      problemIdentification: item.problemIdentification,
      innovationCreativity: item.innovationCreativity,
      feasibilityPracticality: item.feasibilityPracticality,
      marketImpactPotential: item.marketImpactPotential,
      technologyDomainRelevance: item.technologyDomainRelevance,
      pitchDeliveryQA: item.pitchDeliveryQA,
      bonus: item.bonus || 0,
      total
    });
  });

  for (const [domainKey, docs] of toCreateByDomain.entries()) {
    if (!docs.length) continue;
    const Score = getScoreModel(domainKey);
    const created = await Score.insertMany(docs, { ordered: false });
    result.createdRound1 += created.length;
  }

  if (toCreateRoundTwo.length) {
    const RoundTwoScore = getScoreModel("round_two");
    const created = await RoundTwoScore.insertMany(toCreateRoundTwo, { ordered: false });
    result.createdRound2 += created.length;
  }

  return res.status(201).json(result);
};

const listMyRoundTwoScores = async (req, res) => {
  const RoundTwoScore = getScoreModel("round_two");
  const scores = await RoundTwoScore.find({ judge: req.user._id })
    .populate("team", "problemStatement ideaDescription")
    .sort({ createdAt: -1 })
    .lean();
  const response = scores.map((score) => {
    const teamProblemStatement = score.teamProblemStatement || score.team?.problemStatement;
    const teamIdeaDescription = score.teamIdeaDescription || score.team?.ideaDescription;
    const { team, ...rest } = score;
    return { ...rest, teamProblemStatement, teamIdeaDescription };
  });
  return res.json(response);
};

const deleteAllScores = async (req, res) => {
  try {
    let totalDeleted = 0;

    // Delete all scores from all domains
    for (const domain of DOMAINS) {
      const Score = getScoreModel(domain.key);
      const result = await Score.deleteMany({});
      totalDeleted += result.deletedCount;
    }

    // Delete all Round 2 scores
    const RoundTwoScore = getScoreModel("round_two");
    const roundTwoResult = await RoundTwoScore.deleteMany({});
    totalDeleted += roundTwoResult.deletedCount;

    return res.json({
      message: "All scores deleted successfully",
      deletedCount: totalDeleted
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createScore,
  createScoresBulk,
  listMyScores,
  listScoresForTeam,
  listScores,
  listTeamsScoresByDomain,
  listJudgeScoreCounts,
  listRoundTwoTeamsScores,
  createRoundTwoScore,
  createRoundTwoScoresBulk,
  listMyRoundTwoScores,
  createScoresBulkAllJudges,
  deleteAllScores
};
