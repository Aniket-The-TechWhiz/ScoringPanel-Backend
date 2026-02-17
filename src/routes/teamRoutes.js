const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const validate = require("../middleware/validate");
const { teamValidator } = require("../validators/teamValidator");
const {
	createTeam,
	createTeamsBulk,
	listTeams,
	getTeam,
	updateTeam,
	deleteTeam,
	deleteAllTeams
} = require("../controllers/teamController");

const router = express.Router();

router.post("/", auth, role(["admin"]), teamValidator, validate, createTeam);
router.post("/bulk", auth, role(["admin"]), createTeamsBulk);
router.get("/", auth, role(["admin"]), listTeams);
router.delete("/", auth, role(["admin"]), deleteAllTeams);
router.get("/:id", auth, role(["admin"]), getTeam);
router.put("/:id", auth, role(["admin"]), updateTeam);
router.delete("/:id", auth, role(["admin"]), deleteTeam);

module.exports = router;
