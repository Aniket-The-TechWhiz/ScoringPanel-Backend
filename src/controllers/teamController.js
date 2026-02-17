const Team = require("../models/Team");
const DomainJudge = require("../models/DomainJudge");
const Allocation = require("../models/Allocation");
const RoundOneResult = require("../models/RoundOneResult");
const { allocateTeamToLeastLoadedJudge } = require("../utils/allocator");
const { getScoreModel, domainCollectionMap } = require("../utils/scoreModelFactory");

const deleteScoresByFilter = async (filter) => {
  const collections = Object.keys(domainCollectionMap);
  for (const domainKey of collections) {
    const Score = getScoreModel(domainKey);
    await Score.deleteMany(filter);
  }
};

const createTeam = async (req, res) => {
  const { name, teamId, domainKey, problemStatement, ideaDescription, teamMembers } = req.body;
  const existing = await Team.findOne({ teamId });
  if (existing) {
    return res.status(409).json({ message: "Team already exists" });
  }
  const team = await Team.create({ name, teamId, domainKey, problemStatement, ideaDescription, teamMembers: teamMembers || [] });
  const domainJudges = await DomainJudge.find({ domainKey }).select("judge");
  if (domainJudges.length) {
    await allocateTeamToLeastLoadedJudge(
      domainKey,
      domainJudges.map((assignment) => assignment.judge),
      team._id
    );
  }
  return res.status(201).json(team);
};

const createTeamsBulk = async (req, res) => {
  const payload = Array.isArray(req.body) ? req.body : req.body.teams;
  if (!Array.isArray(payload) || !payload.length) {
    return res.status(400).json({ message: "teams array is required" });
  }

  const validTeams = payload.filter(
    (team) => team && team.name && team.teamId && team.domainKey && team.problemStatement
  );
  if (!validTeams.length) {
    return res.status(400).json({ message: "No valid teams provided" });
  }

  const teamIds = validTeams.map((team) => team.teamId);
  const existingTeams = await Team.find({ teamId: { $in: teamIds } }).select("teamId");
  const existingSet = new Set(existingTeams.map((team) => team.teamId));

  const toCreate = validTeams.filter((team) => !existingSet.has(team.teamId));
  if (!toCreate.length) {
    return res.json({ created: 0, skipped: validTeams.length });
  }

  const createdTeams = await Team.insertMany(toCreate, { ordered: false });

  const domainKeys = [...new Set(createdTeams.map((team) => team.domainKey))];
  const domainJudges = await DomainJudge.find({ domainKey: { $in: domainKeys } }).select("domainKey judge");
  const judgeMap = new Map();
  domainJudges.forEach((assignment) => {
    if (!judgeMap.has(assignment.domainKey)) {
      judgeMap.set(assignment.domainKey, []);
    }
    judgeMap.get(assignment.domainKey).push(assignment.judge);
  });

  for (const team of createdTeams) {
    const judges = judgeMap.get(team.domainKey) || [];
    if (judges.length) {
      await allocateTeamToLeastLoadedJudge(team.domainKey, judges, team._id);
    }
  }

  return res.status(201).json({ created: createdTeams.length, skipped: validTeams.length - createdTeams.length });
};

const listTeams = async (req, res) => {
  const teams = await Team.find().sort({ createdAt: -1 });
  return res.json(teams);
};

const getTeam = async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    return res.status(404).json({ message: "Team not found" });
  }
  return res.json(team);
};

const updateTeam = async (req, res) => {
  const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!team) {
    return res.status(404).json({ message: "Team not found" });
  }
  return res.json(team);
};

const deleteTeam = async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (!team) {
    return res.status(404).json({ message: "Team not found" });
  }

  await Allocation.deleteMany({ team: team._id });
  await deleteScoresByFilter({ team: team._id });
  await RoundOneResult.deleteMany({ teamId: team.teamId });
  await team.deleteOne();

  return res.json({ message: "Team deleted" });
};

const deleteAllTeams = async (req, res) => {
  const result = await Team.deleteMany({});
  await Allocation.deleteMany({});
  await deleteScoresByFilter({});
  await RoundOneResult.deleteMany({});
  return res.json({ message: "Teams deleted", deletedCount: result.deletedCount });
};

module.exports = {
  createTeam,
  createTeamsBulk,
  listTeams,
  getTeam,
  updateTeam,
  deleteTeam,
  deleteAllTeams
};
