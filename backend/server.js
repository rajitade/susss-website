require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const newsRoutes = require("./routes/news");
const facultyRoutes = require("./routes/faculty");
const contactRoutes = require("./routes/contact");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length ? allowedOrigins : true,
  })
);
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- API routes ---
app.use("/api/news", newsRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", contactRoutes); // exposes /api/contact, /api/admissions/inquiry, /api/submissions

app.get("/api/health", (req, res) => res.json({ ok: true, school: "SUSSS" }));

// --- Optionally serve the static frontend from the same server ---
// Uncomment to host frontend + backend together on one port:
//
// app.use(express.static(path.join(__dirname, "..", "frontend")));
// app.get("*", (req, res) => res.sendFile(path.join(__dirname, "..", "frontend", "index.html")));

app.use((req, res) => res.status(404).json({ error: "Not found." }));

app.listen(PORT, () => {
  console.log(`SUSSS backend running at http://localhost:${PORT}`);
});
