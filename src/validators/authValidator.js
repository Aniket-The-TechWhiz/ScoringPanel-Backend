const { body } = require("express-validator");

const loginValidator = [
  body().custom((value, { req }) => {
    const { judgeId } = req.body || {};
    if (!judgeId) {
      throw new Error("judgeId is required");
    }
    return true;
  })
];

const bootstrapAdminValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("judgeId").trim().notEmpty().withMessage("judgeId is required")
];

const createJudgeValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("judgeId").trim().notEmpty().withMessage("judgeId is required")
];

module.exports = {
  loginValidator,
  bootstrapAdminValidator,
  createJudgeValidator
};
