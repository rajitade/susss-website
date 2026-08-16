// Very small auth scheme suited to a single-admin school site:
// logging in issues an in-memory token tied to the session lifetime
// of the server process. For multi-admin or persistent-login needs,
// replace this with proper hashed-password + JWT/session auth.

const crypto = require("crypto");

const activeTokens = new Set();

function issueToken() {
  const token = crypto.randomBytes(24).toString("hex");
  activeTokens.add(token);
  return token;
}

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token || !activeTokens.has(token)) {
    return res.status(401).json({ error: "Not authorized. Please sign in again." });
  }
  next();
}

module.exports = { issueToken, requireAdmin };
