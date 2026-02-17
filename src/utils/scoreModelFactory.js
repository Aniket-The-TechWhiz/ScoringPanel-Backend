const mongoose = require("mongoose");
const { DOMAIN_KEYS } = require("../config/constants");

const scoreSchema = new mongoose.Schema(
  {
    judge: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    judgeName: { type: String, required: true, trim: true },
    judgeId: { type: String, trim: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    teamName: { type: String, required: true, trim: true },
    teamId: { type: String, required: true, trim: true },
    teamProblemStatement: { type: String, trim: true },    teamIdeaDescription: { type: String, trim: true },    domainKey: { type: String, required: true, trim: true },
    problemIdentification: { type: Number, required: true, min: 0, max: 15 },
    innovationCreativity: { type: Number, required: true, min: 0, max: 20 },
    feasibilityPracticality: { type: Number, required: true, min: 0, max: 20 },
    marketImpactPotential: { type: Number, required: true, min: 0, max: 15 },
    technologyDomainRelevance: { type: Number, required: true, min: 0, max: 15 },
    pitchDeliveryQA: { type: Number, required: true, min: 0, max: 15 },
    bonus: { type: Number, default: 0, min: 0, max: 5 },
    total: { type: Number, required: true }
  },
  { timestamps: true }
);

const scoreModels = new Map();

const domainCollectionMap = {
  [DOMAIN_KEYS.FINTECH_ECOMMERCE]: "scores_fintech_ecommerce",
  [DOMAIN_KEYS.HEALTH_BIOTECH]: "scores_health_biotech",
  [DOMAIN_KEYS.AGRITECH_RURAL]: "scores_agritech_rural",
  [DOMAIN_KEYS.SUSTAINABLE_SMART_CITIES]: "scores_sustainable_smart_cities",
  [DOMAIN_KEYS.SKILLS_EDTECH]: "scores_skills_edtech",
  round_two: "scores_round_two"
};

const getScoreModel = (domainKey) => {
  const collectionName = domainCollectionMap[domainKey];
  if (!collectionName) {
    throw new Error("Invalid domain key");
  }
  if (scoreModels.has(collectionName)) {
    return scoreModels.get(collectionName);
  }
  const model = mongoose.model(collectionName, scoreSchema, collectionName);
  scoreModels.set(collectionName, model);
  return model;
};

module.exports = {
  getScoreModel,
  domainCollectionMap
};
