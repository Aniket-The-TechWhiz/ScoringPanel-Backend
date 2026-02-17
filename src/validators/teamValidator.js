const { body } = require("express-validator");
const { DOMAINS } = require("../config/constants");

const allowedDomainKeys = DOMAINS.map((domain) => domain.key);

const teamValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("teamId").trim().notEmpty().withMessage("teamId is required"),
  body("problemStatement").trim().notEmpty().withMessage("problemStatement is required"),
  body("ideaDescription").optional().trim().notEmpty().withMessage("ideaDescription cannot be empty"),
  body("domainKey")
    .isIn(allowedDomainKeys)
    .withMessage("domainKey is invalid")
];

module.exports = {
  teamValidator
};
