const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const { calculateRoundOneResults, listRoundOneResults, getRoundOneStatus, exportRoundOneExcel } = require("../controllers/resultController");

const router = express.Router();

router.post("/round-one/calculate", auth, role(["admin"]), calculateRoundOneResults);
router.get("/round-one", auth, role(["admin"]), listRoundOneResults);
router.get("/round-one/status", auth, role(["admin"]), getRoundOneStatus);
// Download Excel of top-3 results per domain
router.get("/round-one/download", auth, role(["admin"]), exportRoundOneExcel);

module.exports = router;