import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDistPath = path.resolve(__dirname, "../frontend/dist");

const app = express();
app.use(cors());
app.use(express.json({ limit: "15mb" }));

// Connect MongoDB using MONGO_URI from environment or local fallback
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/Portfolio";
mongoose
  .connect(mongoUri)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));

const MessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", MessageSchema);

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// POST route (save message)
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body || {};

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please fill in your name, email, and message.",
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: "Database is not connected. Please check MONGO_URI / MongoDB.",
      });
    }

    const newMessage = new Message({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    await newMessage.save();

    return res.status(201).json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("Contact save error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error while saving message.",
    });
  }
});

// GET route (view messages)
app.get("/messages", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ success: false, message: "Database not connected." });
    }
    const messages = await Message.find().sort({ createdAt: -1 });
    return res.json(messages);
  } catch (err) {
    console.error("Fetch messages error:", err);
    return res.status(500).json({ success: false, message: "Failed to fetch messages." });
  }
});

// Serve built React frontend in production (Render single-service deployment)
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.use((req, res) => {
    res.sendFile(path.join(frontendDistPath, "index.html"));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
