const express = require('express');
const passport = require('passport');
const { 
  signup,
  login,
  githubCallback, 
  githubLinkCallback,
  disconnectGithub,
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

  // GitHub account linking route for existing users
  router.get('/github/link', (req, res) => {
    const token = req.query.token;
    if (!token) {
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/settings?error=token_required`);
    }
    
    // Verify token and get user ID
    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const userId = decoded.userId;
      
      // Redirect to GitHub OAuth with user ID in state
      passport.authenticate('github', { 
        scope: ['user:email', 'repo', 'read:org'],
        state: userId // Pass user ID in state parameter
      })(req, res);
    } catch (tokenError) {
      logger.error('Invalid token:', tokenError);
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/settings?error=invalid_token`);
    }
  });

  router.get('/github/link/callback', 
    passport.authenticate('github', { 
      failureRedirect: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/settings?error=github_link_failed` 
    }),
    githubLinkCallback
  );
} else {
  // Fallback routes when OAuth is not configured
  router.get('/github', (req, res) => {
    logger.warn('GitHub OAuth not configured - showing setup instructions');
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/dashboard?error=github_oauth_not_configured`);
  });

  router.get('/github/callback', (req, res) => {
    logger.warn('GitHub OAuth not configured - callback fallback');
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/dashboard?error=github_oauth_not_configured`);
  });
}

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
router.post('/github/disconnect', authenticateToken, disconnectGithub);


module.exports = router;
