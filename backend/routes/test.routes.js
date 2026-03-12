const express = require("express");
const router = express.Router();

let tests = [];
let assignments = []; // { testId, studentEmail }

// CREATE TEST (Admin)
router.post("/create", (req, res) => {
  const { title, questions } = req.body;

  if (!title || !questions) {
    return res.status(400).json({ message: "Title and questions required" });
  }

  const newTest = {
    id: Date.now(),
    title,
    questions,
  };

  tests.push(newTest);

  res.json({ message: "Test created", test: newTest });
});

// GET ALL TESTS
router.get("/", (req, res) => {
  res.json(tests);
});

// ASSIGN TEST TO STUDENT
router.post("/assign", (req, res) => {
  const { testId, studentEmail } = req.body;

  if (!testId || !studentEmail) {
    return res.status(400).json({ message: "testId and studentEmail required" });
  }

  assignments.push({
    testId: Number(testId),
    studentEmail,
  });

  res.json({ message: "Test assigned successfully" });
});

// GET TESTS FOR STUDENT
router.get("/student/:email", (req, res) => {
  const email = req.params.email;

  const assignedTests = assignments
    .filter((a) => a.studentEmail === email)
    .map((a) =>
      tests.find((t) => t.id.toString() === a.testId.toString())
    )
    .filter(Boolean);

  res.json(assignedTests);
});

// GET SINGLE TEST BY ID
router.get("/:id", (req, res) => {
  const test = tests.find(
    (t) => t.id.toString() === req.params.id.toString()
  );

  if (!test) {
    return res.status(404).json({ message: "Test not found" });
  }

  res.json(test);
});

module.exports = router;