const express = require('express');
const passport = require('passport');
const { 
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
      failureRedirect: `${process.env.FRONTEND_URL}/login?error=auth_failed` 
    }),
    githubCallback
  );
} else {
  // Fallback routes when OAuth is not configured
  router.get('/github', (req, res) => {
    logger.warn('GitHub OAuth not configured - redirecting to fallback');
    res.status(503).json({ 
      status: 'error',
      error: 'GitHub OAuth not configured',
      message: 'Please configure GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in your .env file'
    });
  });

  router.get('/github/callback', (req, res) => {
    logger.warn('GitHub OAuth not configured - callback fallback');
    res.status(503).json({ 
      status: 'error',
      error: 'GitHub OAuth not configured',
      message: 'Please configure GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in your .env file'
    });
  });
}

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
