const express = require("express");
const store = require("../store");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

function isEmail(v) {
  return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// POST /api/contact — public
router.post("/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: "Name, email, and message are required." });
  if (!isEmail(email)) return res.status(400).json({ error: "Please enter a valid email address." });

  const record = store.insert("submissions", {
    type: "contact",
    name: name.trim(),
    email: email.trim(),
    subject: (subject || "").trim(),
    message: message.trim(),
    date: new Date().toISOString(),
  });

  // TODO: wire up email delivery (Nodemailer/SendGrid) to NOTIFY_EMAIL here.
  res.status(201).json({ ok: true, id: record.id });
});

// POST /api/admissions/inquiry — public
router.post("/admissions/inquiry", (req, res) => {
  const { studentName, guardianName, phone, email, currentGrade, message } = req.body;
  if (!studentName || !guardianName || !phone) {
    return res.status(400).json({ error: "Student name, guardian name, and phone are required." });
  }
  if (!isEmail(email)) return res.status(400).json({ error: "Please enter a valid email address." });

  const record = store.insert("submissions", {
    type: "admissions",
    studentName: studentName.trim(),
    guardianName: guardianName.trim(),
    phone: phone.trim(),
    email: (email || "").trim(),
    currentGrade: (currentGrade || "").trim(),
    message: (message || "").trim(),
    date: new Date().toISOString(),
  });

  res.status(201).json({ ok: true, id: record.id });
});

// GET /api/submissions — admin only (inbox for both forms)
router.get("/submissions", requireAdmin, (req, res) => {
  const items = store.readAll("submissions").sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json(items);
});

module.exports = router;
