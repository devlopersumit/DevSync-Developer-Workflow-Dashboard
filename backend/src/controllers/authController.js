const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { AppError, catchAsync } = require('../utils/errorHandler');
const logger = require('../utils/logger');
const { validatePreferences } = require('../utils/validators');

/**
 * Generate JWT token with user information
 */
const generateToken = (user) => {
  const payload = {
    userId: user._id,
    username: user.username,
    email: user.email
  };
  
  return jwt.sign(payload, process.env.JWT_SECRET, { 
    expiresIn: process.env.JWT_EXPIRES_IN || '7d' 
  });
};

/**
 * GitHub OAuth callback handler
 */
const githubCallback = catchAsync(async (req, res) => {
  const { user } = req;
  
  if (!user) {
    logger.warn('GitHub OAuth callback failed: No user data');
    return res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
  }

  try {
    // Find or create user
    let dbUser = await User.findOne({ githubId: user.id });
    
    if (!dbUser) {
      dbUser = new User({
        githubId: user.id,
        username: user.username,
        displayName: user.displayName || user.username,
        email: user.email || '',
        avatar: user.avatar || '',
        accessToken: user.accessToken,
        refreshToken: user.refreshToken
      });
      await dbUser.save();
      logger.info(`New user created: ${dbUser.username}`);
    } else {
      // Update access token and last login
      dbUser.accessToken = user.accessToken;
      dbUser.refreshToken = user.refreshToken;
      dbUser.lastLogin = new Date();
      await dbUser.save();
      logger.info(`User updated: ${dbUser.username}`);
    }

    // Generate JWT token
    const token = generateToken(dbUser);
    
    // Redirect to frontend with token
    res.redirect(`${process.env.FRONTEND_URL}/dashboard?token=${token}`);
  } catch (error) {
    logger.error('GitHub callback error:', error);
    res.redirect(`${process.env.FRONTEND_URL}/login?error=server_error`);
  }
});

/**
 * Get current authenticated user
 */
const getCurrentUser = catchAsync(async (req, res) => {
  const user = await User.findById(req.user._id)
    .select('-accessToken -refreshToken')
    .lean();

  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json({
    status: 'success',
    data: {
      user
    }
  });
});

/**
 * Update user preferences
 */
const updatePreferences = [
  validatePreferences,
  catchAsync(async (req, res) => {
    const { darkMode, notifications } = req.body;
    const userId = req.user._id;
    
    const updateData = {};
    if (darkMode !== undefined) updateData['preferences.darkMode'] = darkMode;
    if (notifications !== undefined) updateData['preferences.notifications'] = notifications;
    
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { 
        new: true, 
        runValidators: true 
      }
    ).select('-accessToken -refreshToken');

    if (!user) {
      throw new AppError('User not found', 404);
    }

    logger.info(`User preferences updated for: ${user.username}`);

    res.json({
      status: 'success',
      data: {
        user
      }
    });
  })
];

/**
 * Update user profile information
 */
const updateProfile = catchAsync(async (req, res) => {
  const { displayName, email } = req.body;
  const userId = req.user._id;
  
  const updateData = {};
  if (displayName) updateData.displayName = displayName;
  if (email) updateData.email = email;
  
  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updateData },
    { 
      new: true, 
      runValidators: true 
    }
  ).select('-accessToken -refreshToken');

  if (!user) {
    throw new AppError('User not found', 404);
  }

  logger.info(`User profile updated for: ${user.username}`);

  res.json({
    status: 'success',
    data: {
      user
    }
  });
});

/**
 * Get user statistics
 */
const getUserStats = catchAsync(async (req, res) => {
  const userId = req.user._id;
  
  // Get user with populated data
  const user = await User.findById(userId)
    .select('-accessToken -refreshToken')
    .lean();

  if (!user) {
    throw new AppError('User not found', 404);
  }

  // Calculate basic stats
  const stats = {
    totalRepos: 0, // Will be populated by GitHub API
    totalCommits: 0, // Will be populated by GitHub API
    totalPRs: 0, // Will be populated by GitHub API
    memberSince: user.createdAt,
    lastLogin: user.lastLogin,
    preferences: user.preferences
  };

  res.json({
    status: 'success',
    data: {
      stats
    }
  });
});

/**
 * Logout user
 */
const logout = catchAsync(async (req, res) => {
  // In a more sophisticated setup, you might want to blacklist the token
  // For now, we'll just send a success response
  logger.info(`User logged out: ${req.user?.username || 'Unknown'}`);
  
  res.json({ 
    status: 'success',
    message: 'Logged out successfully' 
  });
});

/**
 * Refresh user token
 */
const refreshToken = catchAsync(async (req, res) => {
  const userId = req.user._id;
  
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const newToken = generateToken(user);
  
  res.json({
    status: 'success',
    data: {
      token: newToken
    }
  });
});

module.exports = {
  githubCallback,
  getCurrentUser,
  updatePreferences,
  updateProfile,
  getUserStats,
  logout,
  refreshToken
};
