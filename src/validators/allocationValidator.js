const { body } = require("express-validator");
const { DOMAINS } = require("../config/constants");

const allowedDomainKeys = DOMAINS.map((domain) => domain.key);

const allocationValidator = [
  body("judgeId").trim().notEmpty().withMessage("judgeId is required"),
  body("teamId").trim().notEmpty().withMessage("teamId is required"),
  body("domainKey").isIn(allowedDomainKeys).withMessage("domainKey is invalid")
];

module.exports = {
  allocationValidator
};
