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
      email: profile.emails?.[0]?.value || '',
      avatar: profile.photos?.[0]?.value || '',
      accessToken: accessToken,
      refreshToken: refreshToken
    };

    // Find existing user or create new one
    let user = await User.findOne({ githubId: profile.id });
    
    if (user) {
      // Update existing user's access token and last login
      user.accessToken = accessToken;
      user.refreshToken = refreshToken;
      user.lastLogin = new Date();
      await user.save();
      
      logger.info(`Updated existing user: ${user.username}`);
    } else {
      // Create new user
      user = new User({
        githubId: profile.id,
        username: profile.username,
        displayName: profile.displayName || profile.username,
        email: profile.emails?.[0]?.value || '',
        avatar: profile.photos?.[0]?.value || '',
        accessToken: accessToken,
        refreshToken: refreshToken
      });
      
      await user.save();
      logger.info(`Created new user: ${user.username}`);
    }

    return done(null, user);
  } catch (error) {
    logger.error('GitHub OAuth error:', error);
    return done(error, null);
  }
}));

/**
 * Serialize user for session
 */
passport.serializeUser((user, done) => {
  done(null, user._id);
});

/**
 * Deserialize user from session
 */
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id).select('-accessToken -refreshToken');
    done(null, user);
  } catch (error) {
    logger.error('Passport deserialize error:', error);
    done(error, null);
  }
});

module.exports = passport;
