const mongoose = require("mongoose");

const allocationSchema = new mongoose.Schema(
  {
    judge: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    domainKey: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

allocationSchema.index({ judge: 1, team: 1 }, { unique: true });

module.exports = mongoose.model("Allocation", allocationSchema);
