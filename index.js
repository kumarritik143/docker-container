const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Routes ──────────────────────────────────────────────────────────────────

app.get("/", (req, res) => {
  res.json({
    message: "Hello World! 🚀",
    service: "hello-world-app",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

// ── Start Server ────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
