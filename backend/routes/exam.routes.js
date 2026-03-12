const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");

const fs = require("fs");
const path = require("path");
const router = express.Router();

// In-memory session tracker (temporary - replace with Redis later)
const activeExamSessions = new Map();

// Start / Access Exam (Protected)
router.get("/:id", authMiddleware, (req, res) => {
  const examId = req.params.id;
  const username = req.user.username;

  // Better IP detection for production
  const clientIP =
    req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  const existingSession = activeExamSessions.get(examId);

  // If exam already active from different IP
  if (existingSession && existingSession.ip !== clientIP) {
    return res.status(403).json({
      message: "Exam already active from another IP address"
    });
  }

  // Store or update session
  activeExamSessions.set(examId, {
    username,
    ip: clientIP,
    startedAt: Date.now()
  });

  res.json({
    examId,
    started: true,
    user: req.user,
    ip: clientIP
  });
});

// Start Exam with Photo Capture (Protected)
router.post("/start/:id", authMiddleware, (req, res) => {
  const examId = req.params.id;
  const { image } = req.body;

  if (!image) {
    return res.status(400).json({ message: "Image required" });
  }

  try {
    // Remove base64 prefix
    const base64Data = image.replace(/^data:image\/png;base64,/, "");

    const uploadDir = path.join(__dirname, "../uploads");

    // Create uploads folder if not exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }

    const fileName = `exam_${examId}_${Date.now()}.png`;
    const filePath = path.join(uploadDir, fileName);

    fs.writeFileSync(filePath, base64Data, "base64");

    console.log(`Exam ${examId} started. Photo saved at: ${filePath}`);

    res.json({ message: "Exam session started with photo", file: fileName });
  } catch (err) {
    console.error("Error saving image:", err);
    res.status(500).json({ message: "Failed to save image" });
  }
});

// Logout / End Exam (Protected)
router.post("/end/:id", authMiddleware, (req, res) => {
  const examId = req.params.id;

  if (activeExamSessions.has(examId)) {
    activeExamSessions.delete(examId);
  }

  res.json({ message: "Exam session ended" });
});

module.exports = router;
