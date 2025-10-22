const express = require('express');
const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;
const { githubCallback, getCurrentUser, updatePreferences, logout } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Configure GitHub OAuth strategy only if credentials are available
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_OAUTH_CALLBACK_URL || 'http://localhost:4000/auth/github/callback'
  }, (accessToken, refreshToken, profile, done) => {
    // This function is called after successful GitHub authentication
    const user = {
      id: profile.id,
      username: profile.username,
      displayName: profile.displayName,
      emails: profile.emails,
      photos: profile.photos,
      accessToken: accessToken
    };
    
    return done(null, user);
  }));
} else {
  console.warn('⚠️  GitHub OAuth credentials not configured. OAuth routes will not work.');
}

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize user from session
passport.deserializeUser((user, done) => {
  done(null, user);
});

// GitHub OAuth routes
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  router.get('/github', passport.authenticate('github', { scope: ['user:email', 'repo'] }));

  router.get('/github/callback', 
    passport.authenticate('github', { failureRedirect: '/login' }),
    githubCallback
  );
} else {
  // Fallback routes when OAuth is not configured
  router.get('/github', (req, res) => {
    res.status(503).json({ 
      error: 'GitHub OAuth not configured',
      message: 'Please configure GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in your .env file'
    });
  });

  router.get('/github/callback', (req, res) => {
    res.status(503).json({ 
      error: 'GitHub OAuth not configured',
      message: 'Please configure GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in your .env file'
    });
  });
}

// Protected routes
router.get('/me', authMiddleware, getCurrentUser);
router.put('/preferences', authMiddleware, updatePreferences);
router.post('/logout', authMiddleware, logout);

module.exports = router;
