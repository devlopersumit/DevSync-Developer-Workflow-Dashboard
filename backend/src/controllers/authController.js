const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { AppError, catchAsync } = require('../utils/errorHandler');
const logger = require('../utils/logger');
const { validatePreferences } = require('../utils/validators');

/**
 * Generate JWT token with user information
 */
const generateToken = (user) => {
  const payload = {
    userId: user._id || user.id,
    username: user.username,
    email: user.email
  };
  
  return jwt.sign(payload, process.env.JWT_SECRET, { 
    expiresIn: process.env.JWT_EXPIRES_IN || '7d' 
  });
};

/**
 * User signup with email and password
 */
const signup = catchAsync(async (req, res) => {
  const { username, email, password } = req.body;

  logger.info(`Signup attempt for: ${email}`);

  // Validate required fields
  if (!username || !email || !password) {
    logger.warn('Signup failed: Missing required fields');
    throw new AppError('Username, email, and password are required', 400);
  }

  // Check if user already exists
  const existingUser = await User.findOne({ 
    $or: [{ email }, { username }] 
  });

  if (existingUser) {
    logger.warn(`Signup failed: User already exists - ${email}`);
    throw new AppError('User with this email or username already exists', 409);
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create new user
  const user = new User({
    username,
    email,
    password: hashedPassword,
    displayName: username,
    preferences: {
      darkMode: false,
      notifications: true
    }
  });

  try {
    await user.save();
    logger.info(`✅ User created successfully: ${user.username} (${user._id})`);
  } catch (saveError) {
    logger.error('❌ Failed to save user:', saveError);
    throw new AppError('Failed to create user account', 500);
  }

  // Generate JWT token
  const token = generateToken(user);

  res.status(201).json({
    status: 'success',
    data: {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        preferences: user.preferences
      },
      token
    }
  });
});

/**
 * User login with email and password
 */
const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    throw new AppError('Email and password are required', 400);
  }

  // Find user by email
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError('Invalid email or password', 401);
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate JWT token
  const token = generateToken(user);

  logger.info(`User logged in: ${user.username}`);

  res.json({
    status: 'success',
    data: {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        preferences: user.preferences
      },
      token
    }
  });
});

/**
 * GitHub OAuth callback handler
 */
const githubCallback = catchAsync(async (req, res) => {
  try {
    logger.info('🔍 GitHub OAuth callback started');
    logger.info(`Request user: ${JSON.stringify(req.user, null, 2)}`);
    
    const { user } = req;
    
    if (!user) {
      logger.warn('❌ GitHub OAuth callback failed: No user data');
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/login?error=auth_failed`);
    }

    logger.info(`✅ Processing GitHub OAuth callback for user: ${user.username} (ID: ${user.id})`);
    
    // Validate user data
    if (!user.id || !user.username) {
      logger.error('❌ Invalid user data from GitHub:', user);
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/login?error=invalid_user_data`);
    }

    // Ensure required fields have default values
    const userData = {
      id: user.id,
      username: user.username,
      displayName: user.displayName || user.username,
      email: user.email || null, // Allow null for GitHub OAuth users without public email
      avatar: user.avatar || '',
      accessToken: user.accessToken || '',
      refreshToken: user.refreshToken || ''
    };

    logger.info(`✅ Processed user data: ${JSON.stringify(userData, null, 2)}`);
    
    // Find or create user
    let dbUser = await User.findOne({ githubId: user.id });
    logger.info(`Database query result by githubId: ${dbUser ? 'User found' : 'User not found'}`);
    
    if (!dbUser) {
      // Check if user exists by email (for linking existing email/password accounts)
      dbUser = await User.findOne({ email: userData.email });
      logger.info(`Database query result by email: ${dbUser ? 'User found' : 'User not found'}`);
      
      if (dbUser) {
        // Link existing user with GitHub
        logger.info('Linking existing user with GitHub...');
        dbUser.githubId = userData.id;
        dbUser.accessToken = userData.accessToken;
        dbUser.refreshToken = userData.refreshToken;
        dbUser.lastLogin = new Date();
        await dbUser.save();
        logger.info(`✅ Existing user linked with GitHub: ${dbUser.username} (${dbUser._id})`);
      } else {
        // Create new user
        logger.info('Creating new user in database...');
        dbUser = new User({
          githubId: userData.id,
          username: userData.username,
          displayName: userData.displayName,
          email: userData.email,
          avatar: userData.avatar,
          accessToken: userData.accessToken,
          refreshToken: userData.refreshToken,
          preferences: {
            darkMode: false,
            notifications: true
          }
        });
        
        await dbUser.save();
        logger.info(`✅ New user created: ${dbUser.username} (${dbUser._id})`);
      }
    } else {
      // Update existing user
      logger.info('Updating existing user...');
      dbUser.accessToken = userData.accessToken;
      dbUser.refreshToken = userData.refreshToken;
      dbUser.lastLogin = new Date();
      await dbUser.save();
      logger.info(`✅ User updated: ${dbUser.username} (${dbUser._id})`);
    }

    // Generate JWT token
    logger.info('Generating JWT token...');
    const token = generateToken(dbUser);
    logger.info(`✅ JWT token generated for user: ${dbUser.username}`);
    
    // Redirect to frontend with token
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    const redirectUrl = `${frontendUrl}/dashboard?token=${token}`;
    logger.info(`✅ Redirecting to: ${redirectUrl}`);
    
    res.redirect(redirectUrl);
  } catch (error) {
    logger.error('❌ GitHub callback error:', error);
    logger.error('Error stack:', error.stack);
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    
    // Provide more specific error messages
    let errorType = 'server_error';
    if (error.name === 'ValidationError') {
      errorType = 'email_validation_failed';
    } else if (error.name === 'MongoError' && error.code === 11000) {
      errorType = 'user_already_exists';
    } else if (error.message.includes('email')) {
      errorType = 'email_validation_failed';
    }
    
    res.redirect(`${frontendUrl}/login?error=${errorType}`);
  }
});

/**
 * GitHub OAuth callback handler for linking accounts
 */
const githubLinkCallback = catchAsync(async (req, res) => {
  try {
    logger.info('🔗 GitHub account linking callback started');
    logger.info(`Request user: ${JSON.stringify(req.user, null, 2)}`);
    logger.info(`State parameter: ${req.query.state}`);
    
    const { user } = req;
    const currentUserId = req.query.state; // Get user ID from state parameter
    
    if (!currentUserId) {
      logger.warn('❌ GitHub linking callback failed: No user ID in state');
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/settings?error=user_id_missing`);
    }
    
    if (!user) {
      logger.warn('❌ GitHub linking callback failed: No user data');
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/settings?error=github_link_failed`);
    }

    logger.info(`✅ Processing GitHub linking for user: ${user.username} (ID: ${user.id})`);
    
    // Validate user data
    if (!user.id || !user.username) {
      logger.error('❌ Invalid user data from GitHub:', user);
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/settings?error=invalid_user_data`);
    }

    // Check if this GitHub account is already linked to another user
    const existingLinkedUser = await User.findOne({ githubId: user.id });
    if (existingLinkedUser && existingLinkedUser._id.toString() !== currentUserId.toString()) {
      logger.warn(`❌ GitHub account already linked to another user: ${existingLinkedUser.username}`);
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/settings?error=github_already_linked`);
    }

    // Find current user and link GitHub account
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) {
      logger.error('❌ Current user not found');
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
      return res.redirect(`${frontendUrl}/settings?error=user_not_found`);
    }

    // Link GitHub account to current user
    currentUser.githubId = user.id;
    currentUser.accessToken = user.accessToken || '';
    currentUser.refreshToken = user.refreshToken || '';
    currentUser.avatar = user.avatar || currentUser.avatar;
    
    // Update display name if not set or if GitHub has a better one
    if (!currentUser.displayName || currentUser.displayName === currentUser.username) {
      currentUser.displayName = user.displayName || user.username;
    }
    
    await currentUser.save();
    logger.info(`✅ GitHub account linked to user: ${currentUser.username} (${currentUser._id})`);

    // Redirect to settings with success message
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/settings?success=github_linked`);
  } catch (error) {
    logger.error('❌ GitHub linking callback error:', error);
    logger.error('Error stack:', error.stack);
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/settings?error=github_link_failed`);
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
 * Disconnect GitHub account
 */
const disconnectGithub = catchAsync(async (req, res) => {
  const userId = req.user._id;
  
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  if (!user.githubId) {
    throw new AppError('GitHub account not linked', 400);
  }

  // Remove GitHub connection
  user.githubId = undefined;
  user.accessToken = undefined;
  user.refreshToken = undefined;
  
  await user.save();
  
  logger.info(`GitHub account disconnected for user: ${user.username}`);
  
  res.json({
    status: 'success',
    message: 'GitHub account disconnected successfully'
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
};
