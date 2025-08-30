const jwt = require("jsonwebtoken");
const adminModel = require("../models/adminModel");

module.exports = async (req, res, next) => {
  let accessToken = req.cookies.accessToken;
  let refreshToken = req.cookies.refreshToken;

  if (!accessToken && !refreshToken) {
    req.flash("errormsg", "You need to login first !");
    res.redirect("/");
  }

  try {
    let decodeAccess = jwt.verify(accessToken, process.env.JWT_KEY);
    let admin = await adminModel
      .findOne({ email: decodeAccess.email })
      .select("-password");
    req.admin = admin;
    return next();
  } catch (error) {
    try {
      let decodedRefresh = jwt.verify(refreshToken, process.env.REFRESH_KEY);

      const newAccessToken = jwt.sign(
        { email: decodedRefresh.email },
        process.env.JWT_KEY,
        { expiresIn: "15m" }
      );

      res.cookie("accessToken", newAccessToken, {
        httpOnly: true,
      });

      let admin = await adminModel
        .findOne({ email: decodedRefresh.email })
        .select("-password");
      req.admin = admin;
      return next();
    } catch (error) {
      req.flash("errormsg", "You need to login first !");
      res.redirect("/");
    }
  }
};
