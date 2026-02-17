const Allocation = require("../models/Allocation");
const listAllocations = async (req, res) => {
  const allocations = await Allocation.find()
    .populate("judge", "name email judgeId")
    .populate("team", "name teamId domainKey")
    .sort({ createdAt: -1 });
  return res.json(allocations);
};

const deleteAllocation = async (req, res) => {
  const allocation = await Allocation.findByIdAndDelete(req.params.id);
  if (!allocation) {
    return res.status(404).json({ message: "Allocation not found" });
  }
  return res.json({ message: "Allocation deleted" });
};

const listJudgeAllocations = async (req, res) => {
  const allocations = await Allocation.find({ judge: req.user._id })
    .populate("team", "name teamId domainKey problemStatement ideaDescription")
    .sort({ createdAt: -1 });
  return res.json(allocations);
};

module.exports = {
  listAllocations,
  deleteAllocation,
  listJudgeAllocations
};
