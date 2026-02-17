const { body } = require("express-validator");
const { DOMAINS } = require("../config/constants");

const allowedDomainKeys = DOMAINS.map((domain) => domain.key);

const domainJudgeValidator = [
  body("domainKey").isIn(allowedDomainKeys).withMessage("domainKey is invalid"),
  body("judgeIds")
    .isArray({ min: 1 })
    .withMessage("judgeIds must be a non-empty array"),
  body("judgeIds.*").trim().notEmpty().withMessage("judgeIds values are required")
];

module.exports = {
  domainJudgeValidator
};
