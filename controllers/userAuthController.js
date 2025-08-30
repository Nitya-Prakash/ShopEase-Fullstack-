const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

module.exports.registerUser = async (req, res) => {
  try {
    let { fullname, username, email, password, age, phonenumber } = req.body;

    let user = await userModel.findOne({
      $or: [{ email: email }, { phonenumber: phonenumber }],
    });
    if (user) {
      req.flash("errormsg", "User already exists !");
      return res.redirect("/");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let createdUser = await userModel.create({
      fullname,
      username,
      email,
      password: hashedPassword,
      age,
      phonenumber,
    });
    let accessToken = generateAccessToken(createdUser);
    let refreshToken = generateRefreshToken(createdUser);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      // The cookie cannot be read by JavaScript (document.cookie)
      secure: true,
      // In development on http://localhost, this will block the cookie (it won’t be set). Use: secure: process.env.NODE_ENV === "production"
      sameSite: "strict",
      // The browser will not send the cookie on any cross-site request (e.g., links from another domain, forms/images/iframed requests).
      maxAge: 60 * 60 * 1000, // 1 hour
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.redirect("/home");
  } catch (error) {
    // ✅ Handle mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      req.flash("errormsg", messages[0]); // show first error
      return res.redirect("/");
    }
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports.loginUser = async (req, res) => {
  let { email, password } = req.body;

  let user = await userModel.findOne({ email: email });
  if (!user) {
    req.flash("errormsg", "Invalid Email or Password");
    return res.redirect("/");
  }

  bcrypt.compare(password, user.password, (err, result) => {
    if (result) {
      let accessToken = generateAccessToken(user);
      let refreshToken = generateRefreshToken(user);

      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 60 * 60 * 1000, // 1 hour
      });
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      res.redirect("/home");
    } else {
      req.flash("errormsg", "Invalid Email or Password");
      res.redirect("/");
    }
  });
};

module.exports.logout = (req, res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });
  req.flash("successmsg", "You have been logged out successfully !");
  res.redirect("/");
};
