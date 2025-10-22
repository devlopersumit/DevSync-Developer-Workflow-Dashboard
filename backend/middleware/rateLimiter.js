/**
 * Rate limiting middleware for DevSync API
 * Implements token bucket algorithm for API rate limiting
 */

const rateLimit = require('express-rate-limit');

// Rate limiting configuration
const createRateLimit = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      error: 'Rate limit exceeded',
      message,
      retryAfter: Math.ceil(windowMs / 1000)
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      res.status(429).json({
        error: 'Rate limit exceeded',
        message,
        retryAfter: Math.ceil(windowMs / 1000)
      });
    }
  });
};

// General API rate limiting
const generalLimiter = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  100, // 100 requests per window
  'Too many requests from this IP, please try again later'
);

// Authentication rate limiting
const authLimiter = createRateLimit(
  15 * 60 * 1000, // 15 minutes
  5, // 5 requests per window
  'Too many authentication attempts, please try again later'
);

// GitHub API rate limiting
const githubLimiter = createRateLimit(
  60 * 1000, // 1 minute
  10, // 10 requests per minute
  'Too many GitHub API requests, please try again later'
);

// Repository operations rate limiting
const repoLimiter = createRateLimit(
  5 * 60 * 1000, // 5 minutes
  50, // 50 requests per window
  'Too many repository requests, please try again later'
);

module.exports = {
  generalLimiter,
  authLimiter,
  githubLimiter,
  repoLimiter
};
