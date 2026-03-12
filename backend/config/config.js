require('dotenv').config();

const config = {
  port: process.env.PORT || 5001,
  jwtSecret: process.env.JWT_SECRET || 'fallback_secret',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379'
};

module.exports = config;
