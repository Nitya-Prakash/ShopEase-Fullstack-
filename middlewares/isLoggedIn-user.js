const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

module.exports = async (req, res, next) => {
  const accessToken = req.cookies.accessToken;
  const refreshToken = req.cookies.refreshToken;

  if (!accessToken && !refreshToken) {
    req.flash("errormsg", "You need to login first");
    return res.redirect("/");
  }

  try {
    let decoded = jwt.verify(accessToken, process.env.JWT_KEY);
    let user = await userModel
      .findOne({ email: decoded.email })
      .select("-password");
    req.user = user;
    return next();
  } catch (err) {
    try {
      let decodedRefresh = jwt.verify(refreshToken, process.env.REFRESH_KEY);

      const newAccessToken = jwt.sign(
        { email: decodedRefresh.email },
        process.env.JWT_KEY,
        { expiresIn: "15m" }
      );

      res.cookie("accessToken", newAccessToken, { httpOnly: true });

      let user = await userModel
        .findOne({ email: decodedRefresh.email })
        .select("-password");
      req.user = user;
      return next();
    } catch (refreshErr) {
      // ✅ Both tokens failed → force login
      req.flash("errormsg", "Session expired, please login again");
      return res.redirect("/");
    }
  }
};
