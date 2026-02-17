const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const validate = require("../middleware/validate");
const { domainJudgeValidator } = require("../validators/domainJudgeValidator");
const { setDomainJudges, listDomainJudges } = require("../controllers/domainJudgeController");

const router = express.Router();

router.post("/assign", auth, role(["admin"]), domainJudgeValidator, validate, setDomainJudges);
router.get("/:domainKey", auth, role(["admin"]), listDomainJudges);

module.exports = router;
