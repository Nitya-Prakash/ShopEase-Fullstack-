const express = require("express");
const isLoggedInUser = require("../middlewares/isLoggedIn-user");
const isLoggedInAdmin = require("../middlewares/isLoggedIn-admin");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("auth", {
    errormsg: req.flash("errormsg"),
    successmsg: req.flash("successmsg"),
  });
});

router.get("/home", isLoggedInUser, (req, res) => {
  res.render("home");
});

router.get("/admindashboard", isLoggedInAdmin, (req, res) => {
  res.render("admindashboard");
});

module.exports = router;
