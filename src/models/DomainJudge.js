const mongoose = require("mongoose");

const domainJudgeSchema = new mongoose.Schema(
  {
    domainKey: { type: String, required: true, trim: true },
    judge: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

domainJudgeSchema.index({ domainKey: 1, judge: 1 }, { unique: true });

module.exports = mongoose.model("DomainJudge", domainJudgeSchema);
