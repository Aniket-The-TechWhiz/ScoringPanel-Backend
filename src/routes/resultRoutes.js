const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const { calculateRoundOneResults, listRoundOneResults, getRoundOneStatus } = require("../controllers/resultController");

const router = express.Router();

router.post("/round-one/calculate", auth, role(["admin"]), calculateRoundOneResults);
router.get("/round-one", auth, role(["admin"]), listRoundOneResults);
router.get("/round-one/status", auth, role(["admin"]), getRoundOneStatus);

module.exports = router;