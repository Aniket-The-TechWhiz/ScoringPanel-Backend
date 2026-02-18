const { body, param } = require("express-validator");

const setupSelectiveAllocationValidator = [
  body("domainKey")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("domainKey is required"),
  body("slot1Teams")
    .isArray({ min: 1 })
    .withMessage("slot1Teams must be a non-empty array"),
  body("slot1Teams.*")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Each team ID in slot1Teams must be a non-empty string"),
  body("slot1Judges")
    .isArray({ min: 1 })
    .withMessage("slot1Judges must be a non-empty array with at least one judge"),
  body("slot1Judges.*")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Each judge ID in slot1Judges must be a non-empty string"),
  body("slot2Judges")
    .isArray({ min: 1 })
    .withMessage("slot2Judges must be a non-empty array with at least one judge"),
  body("slot2Judges.*")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Each judge ID in slot2Judges must be a non-empty string")
];

const getDomainValidator = [
  param("domainKey")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("domainKey parameter is required")
];

module.exports = {
  setupSelectiveAllocationValidator,
  getDomainValidator
};
