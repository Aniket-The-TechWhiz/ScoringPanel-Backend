const mongoose = require("mongoose");

const roundTwoResultSchema = new mongoose.Schema(
  {
    domainKey: { type: String, required: true, trim: true },
    teamId: { type: String, required: true, trim: true },
    teamName: { type: String, required: true, trim: true },
    teamProblemStatement: { type: String, trim: true },
    teamIdeaDescription: { type: String, trim: true },
    teamMembers: { type: [String], default: [] },
    totalScore: { type: Number, required: true },
    innovationCreativityScore: { type: Number, required: true },
    marketImpactPotentialScore: { type: Number, required: true },
    rank: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);

roundTwoResultSchema.index({ teamId: 1 }, { unique: true });

module.exports = mongoose.model("RoundTwoResult", roundTwoResultSchema);
