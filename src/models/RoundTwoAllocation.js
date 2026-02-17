const mongoose = require("mongoose");

const roundTwoAllocationSchema = new mongoose.Schema(
  {
    judge: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    judgeName: { type: String, required: true, trim: true },
    judgeId: { type: String, required: true, trim: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    teamId: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

roundTwoAllocationSchema.index({ judge: 1, team: 1 }, { unique: true });

module.exports = mongoose.model("RoundTwoAllocation", roundTwoAllocationSchema);
