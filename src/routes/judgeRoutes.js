const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const {
	createJudgesBulk,
	listJudges,
	getJudge,
	updateJudge,
	deleteJudge,
	deleteAllJudges
} = require("../controllers/judgeController");

const router = express.Router();

router.post("/bulk", auth, role(["admin"]), createJudgesBulk);
router.get("/", auth, role(["admin"]), listJudges);
router.delete("/", auth, role(["admin"]), deleteAllJudges);
router.get("/:id", auth, role(["admin"]), getJudge);
router.put("/:id", auth, role(["admin"]), updateJudge);
router.delete("/:id", auth, role(["admin"]), deleteJudge);

module.exports = router;
