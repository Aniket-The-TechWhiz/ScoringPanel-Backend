const mongoose = require("mongoose");

// Model for selective allocation for specific domains (e.g., Sustainable Solutions and Smart Cities)
const selectiveAllocationSchema = new mongoose.Schema(
  {
    domainKey: { type: String, required: true, trim: true },
    slot: { type: Number, required: true, enum: [1, 2] }, // Slot 1: Multiple judges, Slot 2: Single judge
    judges: [{ type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }],
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true }],
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

selectiveAllocationSchema.index({ domainKey: 1, slot: 1 });

module.exports = mongoose.model("SelectiveAllocation", selectiveAllocationSchema);
