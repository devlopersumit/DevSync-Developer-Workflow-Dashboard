const express = require('express');
const passport = require('passport');
const { 
  signup,
  login,
  githubCallback, 
  getCurrentUser, 
  updatePreferences, 
  updateProfile,
  getUserStats,
  logout, 
  refreshToken 
} = require('../controllers/authController');
const { authenticateToken } = require('../middleware/authMiddleware');
const logger = require('../utils/logger');

const router = express.Router();

// GitHub OAuth routes
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  router.get('/github', passport.authenticate('github', { 
    scope: ['user:email', 'repo', 'read:org'] 
  }));

  router.get('/github/callback', 
    passport.authenticate('github', { 
      failureRedirect: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/login?error=auth_failed` 
    }),
    githubCallback
  );
} else {
  // Fallback routes when OAuth is not configured
  router.get('/github', (req, res) => {
    logger.warn('GitHub OAuth not configured - redirecting to fallback');
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/login?error=oauth_not_configured`);
  });

  router.get('/github/callback', (req, res) => {
    logger.warn('GitHub OAuth not configured - callback fallback');
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/login?error=oauth_not_configured`);
  });
}

// Debug endpoint to test frontend-backend communication
router.get('/debug', (req, res) => {
  res.json({
    status: 'success',
    message: 'Backend is working correctly',
    timestamp: new Date().toISOString(),
    cors: {
      origin: req.headers.origin,
      allowed: true
    },
    environment: {
      nodeEnv: process.env.NODE_ENV,
      frontendUrl: process.env.FRONTEND_URL
    }
  });
});

// Public auth routes
router.post('/signup', signup);
router.post('/login', login);

// Database test route
router.get('/test-db', async (req, res) => {
  try {
    const User = require('../models/User');
    const userCount = await User.countDocuments();
    res.json({
      status: 'success',
      message: 'Database connection working',
      userCount: userCount
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Database connection failed',
      error: error.message
    });
  }
});

// OAuth test route
router.get('/test-oauth', (req, res) => {
  const isConfigured = !!(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET);
  res.json({
    status: 'success',
    oauthConfigured: isConfigured,
    githubClientId: process.env.GITHUB_CLIENT_ID ? 'Set' : 'Not set',
    githubClientSecret: process.env.GITHUB_CLIENT_SECRET ? 'Set' : 'Not set',
    callbackUrl: process.env.GITHUB_OAUTH_CALLBACK_URL || 'http://localhost:4000/auth/github/callback'
  });
});

// Authentication status check
router.get('/status', (req, res) => {
  const isConfigured = !!(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET);
  
  res.json({
    status: 'success',
    data: {
      oauthConfigured: isConfigured,
      githubAuthUrl: isConfigured ? '/auth/github' : null
    }
  });
});

// Protected routes
router.get('/me', authenticateToken, getCurrentUser);
router.get('/stats', authenticateToken, getUserStats);
router.put('/preferences', authenticateToken, updatePreferences);
router.put('/profile', authenticateToken, updateProfile);
router.post('/refresh', authenticateToken, refreshToken);
router.post('/logout', authenticateToken, logout);


module.exports = router;
