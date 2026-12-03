const { rateLimit } = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes, written in milliseconds
  limit: 70,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

module.exports = limiter;
