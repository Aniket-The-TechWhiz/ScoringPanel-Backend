const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    teamId: { type: String, required: true, unique: true, trim: true },
    domainKey: { type: String, required: true, trim: true },
    problemStatement: { type: String, required: true, trim: true },
    ideaDescription: { type: String, trim: true },
    teamMembers: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Team", teamSchema);
