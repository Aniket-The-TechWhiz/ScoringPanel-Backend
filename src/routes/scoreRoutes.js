const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const validate = require("../middleware/validate");
const { scoreValidator, scoreBulkValidator, scoreAdminBulkValidator } = require("../validators/scoreValidator");
const {
	createScore,
	createScoresBulk,
	createScoresBulkAllJudges,
	listMyScores,
	listScoresForTeam,
	listScores,
	listTeamsScoresByDomain,
	listJudgeScoreCounts,
	listRoundTwoTeamsScores,
	createRoundTwoScore,
	createRoundTwoScoresBulk,
	listMyRoundTwoScores,
	deleteAllScores
} = require("../controllers/scoreController");

const router = express.Router();

router.post("/", auth, role(["judge"]), scoreValidator, validate, createScore);
router.post("/bulk", auth, role(["judge"]), scoreBulkValidator, validate, createScoresBulk);
router.post("/bulk/admin", auth, role(["admin"]), scoreAdminBulkValidator, validate, createScoresBulkAllJudges);
router.delete("/bulk/admin/all", auth, role(["admin"]), deleteAllScores);
router.post("/round-two", auth, role(["judge"]), scoreValidator, validate, createRoundTwoScore);
router.post("/round-two/bulk", auth, role(["judge"]), scoreBulkValidator, validate, createRoundTwoScoresBulk);
router.get("/my", auth, role(["judge"]), listMyScores);
router.get("/my/round-two", auth, role(["judge"]), listMyRoundTwoScores);
router.get("/round-two/teams", auth, role(["admin"]), listRoundTwoTeamsScores);
router.get("/domain/:domainKey/teams", auth, role(["admin"]), listTeamsScoresByDomain);
router.get("/team/:teamId", auth, role(["admin"]), listScoresForTeam);
router.get("/judges/count", auth, role(["admin"]), listJudgeScoreCounts);
router.get("/", auth, role(["admin"]), listScores);

module.exports = router;
