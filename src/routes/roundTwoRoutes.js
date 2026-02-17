const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const {
	setupRoundTwo,
	calculateRoundTwoResults,
	listRoundTwoResults,
	listRoundTwoAllocations,
	exportRoundTwoResults
} = require("../controllers/roundTwoController");

const router = express.Router();

router.post("/setup", auth, role(["admin"]), setupRoundTwo);
router.post("/calculate", auth, role(["admin"]), calculateRoundTwoResults);
router.get("/results", auth, role(["admin"]), listRoundTwoResults);
router.get("/export", auth, role(["admin"]), exportRoundTwoResults);
router.get("/allocations", auth, role(["admin", "judge"]), listRoundTwoAllocations);

module.exports = router;
