// serve.js
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// ✅ Fix for __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ CORS setup
app.use(cors({
  origin: [
    "http://13.126.228.69:8090",
    "http://localhost:3000",
    "http://192.168.0.156:8090",
    "https://lms.peday.money"
  ],
  methods: "GET,POST,PUT,DELETE,OPTIONS",
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// ✅ Serve React build
app.use(express.static(path.join(__dirname, "build")));

// ✅ SPA Fallback (refresh fix)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// ✅ Start server
const PORT = 8090;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
