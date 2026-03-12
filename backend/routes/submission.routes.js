const express = require("express");
const router = express.Router();

let submissions = [];

// 1️⃣ Submit Exam
router.post("/", (req, res) => {
  const { testId, studentEmail, answers, violations } = req.body;

  const submission = {
    id: Date.now(),
    testId,
    studentEmail,
    answers,
    violations,
    score: null,
    status: "pending"
  };

  submissions.push(submission);

  res.json({ message: "Submission saved", submission });
});

// 2️⃣ Get All Submissions (Admin)
router.get("/", (req, res) => {
  res.json(submissions);
});

// 3️⃣ Evaluate Submission
router.post("/evaluate/:id", (req, res) => {
  const { score } = req.body;
  const submission = submissions.find(s => s.id == req.params.id);

  if (!submission) {
    return res.status(404).json({ message: "Submission not found" });
  }

  submission.score = score;
  submission.status = "evaluated";

  res.json({ message: "Submission evaluated", submission });
});

// 4️⃣ Get Student Results
router.get("/student/:email", (req, res) => {
  const studentSubs = submissions.filter(
    s => s.studentEmail === req.params.email
  );

  res.json(studentSubs);
});

module.exports = router;