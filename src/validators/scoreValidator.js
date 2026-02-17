const { body } = require("express-validator");
const { DOMAINS } = require("../config/constants");

const allowedDomainKeys = DOMAINS.map((domain) => domain.key);

const scoreValidator = [
  body("teamId").trim().notEmpty().withMessage("teamId is required"),
  body("domainKey").isIn(allowedDomainKeys).withMessage("domainKey is invalid"),
  body("problemIdentification").isFloat({ min: 0, max: 15 }),
  body("innovationCreativity").isFloat({ min: 0, max: 20 }),
  body("feasibilityPracticality").isFloat({ min: 0, max: 20 }),
  body("marketImpactPotential").isFloat({ min: 0, max: 15 }),
  body("technologyDomainRelevance").isFloat({ min: 0, max: 15 }),
  body("pitchDeliveryQA").isFloat({ min: 0, max: 15 }),
  body("bonus").optional().isFloat({ min: 0, max: 5 })
];

const scoreBulkValidator = [
  body().isArray({ min: 1 }).withMessage("scores array is required"),
  body("*.teamId").trim().notEmpty().withMessage("teamId is required"),
  body("*.domainKey").isIn(allowedDomainKeys).withMessage("domainKey is invalid"),
  body("*.problemIdentification").isFloat({ min: 0, max: 15 }),
  body("*.innovationCreativity").isFloat({ min: 0, max: 20 }),
  body("*.feasibilityPracticality").isFloat({ min: 0, max: 20 }),
  body("*.marketImpactPotential").isFloat({ min: 0, max: 15 }),
  body("*.technologyDomainRelevance").isFloat({ min: 0, max: 15 }),
  body("*.pitchDeliveryQA").isFloat({ min: 0, max: 15 }),
  body("*.bonus").optional().isFloat({ min: 0, max: 5 })
];

const scoreAdminBulkValidator = [
  body().isArray({ min: 1 }).withMessage("scores array is required"),
  body("*.judgeId").trim().notEmpty().withMessage("judgeId is required"),
  body("*.teamId").trim().notEmpty().withMessage("teamId is required"),
  body("*.domainKey").isIn(allowedDomainKeys).withMessage("domainKey is invalid"),
  body("*.round").optional().isIn(["Round 1", "Round 2"]).withMessage("round is invalid"),
  body("*.problemIdentification").isFloat({ min: 0, max: 15 }),
  body("*.innovationCreativity").isFloat({ min: 0, max: 20 }),
  body("*.feasibilityPracticality").isFloat({ min: 0, max: 20 }),
  body("*.marketImpactPotential").isFloat({ min: 0, max: 15 }),
  body("*.technologyDomainRelevance").isFloat({ min: 0, max: 15 }),
  body("*.pitchDeliveryQA").isFloat({ min: 0, max: 15 }),
  body("*.bonus").optional().isFloat({ min: 0, max: 5 })
];

module.exports = {
  scoreValidator,
  scoreBulkValidator,
  scoreAdminBulkValidator
};
