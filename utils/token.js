const jwt = require("jsonwebtoken");

const generateAccessToken = (user) => {
  let token = jwt.sign(
    { email: user.email, id: user._id },
    process.env.JWT_KEY,
    {
      expiresIn: "1h",
    }
  );
  return token;
};

const generateRefreshToken = (user) => {
  let token = jwt.sign(
    { email: user.email, id: user._id },
    process.env.JWT_KEY,
    { expiresIn: "7d" }
  );
  return token;
};

module.exports = { generateAccessToken, generateRefreshToken };
