const bcrypt = require("bcrypt");
const adminModel = require("../models/adminModel");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

module.exports.registerAdmin = async (req, res) => {
  try {
    let { fullname, username, email, password, age, phonenumber, gstin } =
      req.body;

    let admin = await adminModel.findOne({
      $or: [{ email: email }, { phonenumber: phonenumber }],
    });
    if (admin) {
      req.flash("errormsg", "Admin already exists !");
      return res.redirect("/");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let createdAdmin = await adminModel.create({
      fullname,
      username,
      email,
      password: hashedPassword,
      age,
      phonenumber,
      gstin,
    });

    const accessToken = generateAccessToken(createdAdmin);
    const refreshToken = generateRefreshToken(createdAdmin);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: true,
      maxAge: 60 * 60 * 1000,
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.redirect("/admindashboard");
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      req.flash("errormsg", messages[0]);
      return res.redirect("/");
    }
    res.status(500).json({ mesage: "Server Error", error });
  }
};

module.exports.loginAdmin = async (req, res) => {
  let { email, password } = req.body;

  let admin = await adminModel.findOne({ email: email });
  if (!admin) {
    req.flash("errormsg", "Invalid email or password !");
    res.redirect("/");
  }

  bcrypt.compare(password, admin.password, (err, result) => {
    if (result) {
      let accessToken = generateAccessToken(admin);
      let refreshToken = generateRefreshToken(admin);

      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: true,
        sameSite: true,
        maxAge: 60 * 60 * 1000,
      });
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      res.redirect("/admindashboard");
    } else {
      req.flash("errormsg", "Invalid email or password !");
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
  req.flash("successmsg", "You have been successfully logged out !");
  res.redirect("/");
};
