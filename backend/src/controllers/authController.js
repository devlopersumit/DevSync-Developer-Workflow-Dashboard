const jwt = require('jsonwebtoken');
const User = require('../models/User');
const GitHubClient = require('../lib/githubClient');

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// GitHub OAuth callback
const githubCallback = async (req, res) => {
  try {
    const { user } = req;
    
    if (!user) {
      return res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
    }

    // Find or create user
    let dbUser = await User.findOne({ githubId: user.id });
    
    if (!dbUser) {
      dbUser = new User({
        githubId: user.id,
        username: user.username,
        displayName: user.displayName || user.username,
        email: user.emails?.[0]?.value || '',
        avatar: user.photos?.[0]?.value || '',
        accessToken: user.accessToken
      });
      await dbUser.save();
    } else {
      // Update access token and last login
      dbUser.accessToken = user.accessToken;
      dbUser.lastLogin = new Date();
      await dbUser.save();
    }

    // Generate JWT token
    const token = generateToken(dbUser._id);
    
    // Redirect to frontend with token
    res.redirect(`${process.env.FRONTEND_URL}/dashboard?token=${token}`);
  } catch (error) {
    console.error('GitHub callback error:', error);
    res.redirect(`${process.env.FRONTEND_URL}/login?error=server_error`);
  }
};

// Get current user
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-accessToken -refreshToken');
    res.json(user);
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: 'Failed to get user information' });
  }
};

// Update user preferences
const updatePreferences = async (req, res) => {
  try {
    const { darkMode, notifications } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { 
        $set: { 
          'preferences.darkMode': darkMode,
          'preferences.notifications': notifications
        }
      },
      { new: true }
    ).select('-accessToken -refreshToken');

    res.json(user);
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({ error: 'Failed to update preferences' });
  }
};

// Logout
const logout = async (req, res) => {
  try {
    // In a more sophisticated setup, you might want to blacklist the token
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Failed to logout' });
  }
};

module.exports = {
  githubCallback,
  getCurrentUser,
  updatePreferences,
  logout
};
