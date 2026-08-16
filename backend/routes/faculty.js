const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const store = require("../store");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

const UPLOAD_DIR = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 }, // 4MB
  fileFilter: (req, file, cb) => {
    const ok = ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype);
    cb(ok ? null : new Error("Only JPG, PNG, or WEBP photos are allowed."), ok);
  },
});

// GET /api/faculty — public
router.get("/", (req, res) => {
  res.json(store.readAll("faculty"));
});

// POST /api/faculty — admin only. Accepts multipart/form-data with an
// optional "photo" file field, or plain form fields with no photo.
router.post("/", requireAdmin, (req, res, next) => {
  upload.single("photo")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    next();
  });
}, (req, res) => {
  const { name, role, department } = req.body;
  if (!name || !role || !department) {
    return res.status(400).json({ error: "Name, role, and department are required." });
  }
  const photoUrl = req.file ? `/uploads/${req.file.filename}` : null;
  const record = store.insert("faculty", {
    name: name.trim(),
    role: role.trim(),
    department: department.trim(),
    photoUrl,
  });
  res.status(201).json(record);
});

// DELETE /api/faculty/:id — admin only
router.delete("/:id", requireAdmin, (req, res) => {
  const items = store.readAll("faculty");
  const target = items.find((f) => f.id === req.params.id);
  if (target && target.photoUrl) {
    const filePath = path.join(UPLOAD_DIR, path.basename(target.photoUrl));
    fs.unlink(filePath, () => {}); // best-effort cleanup, ignore errors
  }
  store.remove("faculty", req.params.id);
  res.json({ ok: true });
});

module.exports = router;
