const express = require("express");
const store = require("../store");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

// GET /api/news?limit=3  — public
router.get("/", (req, res) => {
  const items = store.readAll("news").sort((a, b) => new Date(b.date) - new Date(a.date));
  const limit = parseInt(req.query.limit, 10);
  res.json(limit ? items.slice(0, limit) : items);
});

// POST /api/news — admin only
router.post("/", requireAdmin, (req, res) => {
  const { title, summary, body } = req.body;
  if (!title || !summary) return res.status(400).json({ error: "Title and summary are required." });
  const record = store.insert("news", {
    title: title.trim(),
    summary: summary.trim(),
    body: (body || "").trim(),
    date: new Date().toISOString(),
  });
  res.status(201).json(record);
});

// DELETE /api/news/:id — admin only
router.delete("/:id", requireAdmin, (req, res) => {
  store.remove("news", req.params.id);
  res.json({ ok: true });
});

module.exports = router;
