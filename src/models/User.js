const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: ["admin", "judge"], required: true },
    judgeId: { type: String, required: true, unique: true, trim: true },
    judgeType: { type: String, enum: ["Internal", "External"] }
  },
  { timestamps: true }
);

userSchema.pre("save", async function handleHash(next) {
  if (typeof next === "function") return next();
});

userSchema.methods.comparePassword = function comparePassword() {
  return false;
};

module.exports = mongoose.model("User", userSchema);
