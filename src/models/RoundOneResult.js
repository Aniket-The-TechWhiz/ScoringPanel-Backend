const mongoose = require("mongoose");

const roundOneResultSchema = new mongoose.Schema(
  {
    domainKey: { type: String, required: true, trim: true },
    teamId: { type: String, required: true, trim: true },
    teamName: { type: String, required: true, trim: true },
    teamProblemStatement: { type: String, trim: true },
    teamIdeaDescription: { type: String, trim: true },
    totalScore: { type: Number, required: true },
    innovationCreativityScore: { type: Number, required: true },
    marketImpactPotentialScore: { type: Number, required: true },
    rank: { type: Number, required: true, min: 1 },
    isSlot1: { type: Boolean, default: false },
    judgeCount: { type: Number, default: 1 },
    scoreCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

roundOneResultSchema.index({ domainKey: 1, teamId: 1 }, { unique: true });

module.exports = mongoose.model("RoundOneResult", roundOneResultSchema);