const express = require("express");
const router = express.Router();

let students = []; // In-memory storage (for now)

// Register Student
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const existing = students.find((s) => s.email === email);
  if (existing) {
    return res.status(400).json({ message: "Email already registered" });
  }

  const newStudent = {
    id: Date.now(),
    name,
    email,
  };

  students.push(newStudent);

  res.json({ message: "Student registered successfully", student: newStudent });
});

// Get All Students (Admin)
router.get("/", (req, res) => {
  res.json(students);
});

module.exports = router;