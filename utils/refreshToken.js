const { mongo, default: mongoose } = require("mongoose");
const refreshTokenModel = require("../models/refreshTokenModel");

const storeRefreshTokens = async (token, userId) => {
  const refreshToken = await refreshTokenModel.create({
    token,
    userId,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
  });
};

module.exports = { storeRefreshTokens };
