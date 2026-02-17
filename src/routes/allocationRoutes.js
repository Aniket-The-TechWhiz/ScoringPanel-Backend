const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const { listAllocations, deleteAllocation, listJudgeAllocations } = require("../controllers/allocationController");

const router = express.Router();

router.get("/", auth, role(["admin"]), listAllocations);
router.delete("/:id", auth, role(["admin"]), deleteAllocation);
router.get("/me", auth, role(["judge"]), listJudgeAllocations);

module.exports = router;
