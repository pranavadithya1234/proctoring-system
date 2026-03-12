require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config/config');

// Routes
const authRoutes = require('./routes/auth.routes');
const examRoutes = require('./routes/exam.routes');
const studentRoutes = require('./routes/student.routes');
const testRoutes = require('./routes/test.routes');
const submissionRoutes = require('./routes/submission.routes');

const app = express();
const PORT = config.port;

// Global Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.set('trust proxy', true);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend ready for proctoring' });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/exam', examRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/tests', testRoutes);
app.use('/api/submissions', submissionRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Start Server
app.listen(PORT, '127.0.0.1', () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});
