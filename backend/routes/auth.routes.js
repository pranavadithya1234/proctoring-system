const express = require("express");
const router = express.Router();

// In-memory admin storage
let admins = [
  {
    id: 1,
    email: "admin@proctor.com",
    password: "admin123",
    role: "admin",
  },
];

// ADMIN LOGIN
router.post("/admin/login", (req, res) => {
  const { email, password } = req.body;

  const admin = admins.find(
    (a) => a.email === email && a.password === password
  );

  if (!admin) {
    return res.status(401).json({
      message: "Invalid admin credentials",
    });
  }

  res.json({
    message: "Admin login successful",
    user: {
      id: admin.id,
      email: admin.email,
      role: admin.role,
    },
  });
});

// STUDENT LOGIN (temporary simple check)
router.post("/student/login", (req, res) => {
  const { email } = req.body;

  res.json({
    message: "Student login successful",
    user: {
      email,
      role: "student",
    },
  });
});

module.exports = router;