const express = require("express");
const {
  registerAdmin,
  loginAdmin,
  logout,
} = require("../controllers/adminAuthController");
const router = express.Router();

router.post("/register", registerAdmin);

router.post("/login", loginAdmin);

router.get("/logout", logout);

module.exports = router;
