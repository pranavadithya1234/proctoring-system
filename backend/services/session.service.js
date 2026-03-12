

// Simple in-memory session store (Replace with Redis later)
const activeExamSessions = new Map();

const startSession = (examId, username, ip) => {
  const existingSession = activeExamSessions.get(examId);

  if (existingSession && existingSession.ip !== ip) {
    return {
      allowed: false,
      message: "Exam already active from another IP address"
    };
  }

  activeExamSessions.set(examId, {
    username,
    ip,
    startedAt: Date.now()
  });

  return {
    allowed: true
  };
};

const endSession = (examId) => {
  if (activeExamSessions.has(examId)) {
    activeExamSessions.delete(examId);
  }

  return {
    message: "Exam session ended"
  };
};

const getSession = (examId) => {
  return activeExamSessions.get(examId) || null;
};

module.exports = {
  startSession,
  endSession,
  getSession
};