const express = require("express");
const rateLimit = require("express-rate-limit");
const { issueToken } = require("../middleware/auth");

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { error: "Too many attempts. Please wait a few minutes and try again." },
});

// POST /api/admin/login — public, rate-limited
router.post("/login", loginLimiter, (req, res) => {
  const { password } = req.body;
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Incorrect password." });
  }
  res.json({ token: issueToken() });
});

module.exports = router;
