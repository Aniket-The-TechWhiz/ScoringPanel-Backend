const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const validate = require("../middleware/validate");
const { bootstrapAdmin, login, createJudge, deleteAdmin } = require("../controllers/authController");
const { loginValidator, bootstrapAdminValidator, createJudgeValidator } = require("../validators/authValidator");

const router = express.Router();

router.post("/admin/bootstrap", bootstrapAdminValidator, validate, bootstrapAdmin);
router.delete("/admin", auth, role(["admin"]), deleteAdmin);
router.post("/login", loginValidator, validate, login);
router.post("/judges", auth, role(["admin"]), createJudgeValidator, validate, createJudge);

module.exports = router;
