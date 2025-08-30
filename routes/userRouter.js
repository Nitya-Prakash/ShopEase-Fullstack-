const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  logout,
} = require("../controllers/userAuthController");

router.post("/register", registerUser);

router.get("/register", (req, res) => {
  let errormsg = req.flash("errormsg");
  res.render("auth", { errormsg });
});

router.post("/login", loginUser);

router.get("/logout", logout);

module.exports = router;
