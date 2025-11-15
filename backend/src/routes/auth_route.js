const express = require("express");
const {
  validateRegister,
  validateLogin,
  authorization,
} = require("../middlewares/auth_middleware.js");
const {
  register,
  login,
  getProfile,
} = require("../controllers/auth_controller.js");
const { user, admin, vendor } = require("../constants/auth");

const router = express.Router();

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.get("/profile", authorization(user, admin, vendor), getProfile);

module.exports = router;
