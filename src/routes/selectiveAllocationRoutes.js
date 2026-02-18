const express = require("express");
const router = express.Router();
const {
  setupSelectiveAllocation,
  getSelectiveAllocation,
  getSlot1AveragedScores,
  deleteSelectiveAllocation
} = require("../controllers/selectiveAllocationController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const validate = require("../middleware/validate");
const {
  setupSelectiveAllocationValidator,
  getDomainValidator
} = require("../validators/selectiveAllocationValidator");

// Setup selective allocation (Admin only)
router.post(
  "/",
  auth,
  role(["admin"]),
  ...setupSelectiveAllocationValidator,
  validate,
  setupSelectiveAllocation
);

// Get selective allocation for a domain
router.get(
  "/:domainKey",
  auth,
  ...getDomainValidator,
  validate,
  getSelectiveAllocation
);

// Get averaged scores for Slot 1 teams
router.get(
  "/:domainKey/slot1/scores",
  auth,
  ...getDomainValidator,
  validate,
  getSlot1AveragedScores
);

// Delete selective allocation
router.delete(
  "/:domainKey",
  auth,
  role(["admin"]),
  ...getDomainValidator,
  validate,
  deleteSelectiveAllocation
);

module.exports = router;
