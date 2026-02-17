const express = require("express");
const { listDomains } = require("../controllers/domainController");

const router = express.Router();

router.get("/", listDomains);

module.exports = router;
