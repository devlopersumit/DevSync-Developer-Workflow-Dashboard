const passport = require('passport');
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');
const logger = require('../utils/logger');

/**
 * GitHub OAuth Strategy Configuration
 */
passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: process.env.GITHUB_OAUTH_CALLBACK_URL || 'http://localhost:4000/auth/github/callback'
}, async (accessToken, refreshToken, profile, done) => {
  try {
    logger.info(`GitHub OAuth attempt for user: ${profile.username}`);
    
    // Extract user information from GitHub profile
    const userData = {
      id: profile.id,
      username: profile.username,
      displayName: profile.displayName || profile.username,
      email: profile.emails?.[0]?.value || null, // Allow null if no email
      avatar: profile.photos?.[0]?.value || '',
      accessToken: accessToken,
      refreshToken: refreshToken
    };

    // Return user data to callback controller
    return done(null, userData);
  } catch (error) {
    logger.error('GitHub OAuth error:', error);
    return done(error, null);
  }
}));

/**
 * Serialize user for session
 */
passport.serializeUser((user, done) => {
  // For OAuth, we don't need to serialize to database ID
  // Just pass the user data directly
  done(null, user);
});

/**
 * Deserialize user from session
 */
passport.deserializeUser((user, done) => {
  // User data is already available from serialize
  done(null, user);
});

module.exports = passport;
