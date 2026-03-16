# AI-Based Online Examination Proctoring System
A cutting-edge, secure proctoring solution designed to maintain the integrity of online examinations. This robust platform utilizes advanced Artificial Intelligence and computer vision to monitor candidates, detect anomalies, and provide an actionable dashboard for educators to review sessions.

🌟 Key Features
Real-time Monitoring: Connects to candidate cameras and analyzes video streams via WebSockets (Socket.io).
Computer Vision Integration: Powered by @mediapipe (Face Detection, Face Mesh) and TensorFlow (@tensorflow/tfjs) for precise tracking of candidate behavior, head pose, and unauthorized individuals.
Micro-expressions & Fraud Detection: Intelligent algorithms trained to detect subtle indicators of potential cheating via face-api.js.
High-Security API: Backend secured using Helmet, Express Rate Limit, and JWT based authentication.
Robust State Management: Utilizes Redis for sub-millisecond caching of active exam sessions and token validation.
Two-Factor Authentication (Ready): Backend infrastructure includes speakeasy for robust 2FA support.
🛠️ Technology Stack
Frontend Container: React 19, TypeScript, React Router DOM
Frontend AI Models: TensorFlow.js, MediaPipe, face-api.js
Backend Architecture: Node.js (>= 20.x), Express.js
Real-time Comms: Socket.io
Datastore/Caching: Redis
