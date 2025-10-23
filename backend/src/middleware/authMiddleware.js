const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { AppError, catchAsync } = require('../utils/errorHandler');
const logger = require('../utils/logger');

/**
 * Authenticate JWT token middleware
 */
const authenticateToken = catchAsync(async (req, res, next) => {
  // Get token from header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    throw new AppError('Access token required', 401);
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from database
    const user = await User.findById(decoded.userId)
      .select('-accessToken -refreshToken');
    
    if (!user) {
      throw new AppError('User not found', 401);
    }

    // Check if user is still active
    if (!user.lastLogin) {
      throw new AppError('User account is inactive', 401);
    }

    // Add user to request object
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      throw new AppError('Invalid token', 401);
    }
    if (error.name === 'TokenExpiredError') {
      throw new AppError('Token expired', 401);
    }
    throw error;
  }
});

/**
 * Optional authentication middleware (doesn't throw error if no token)
 */
const optionalAuth = catchAsync(async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId)
      .select('-accessToken -refreshToken');
    
    req.user = user;
    next();
  } catch (error) {
    // If token is invalid, just continue without user
    req.user = null;
    next();
  }
});

/**
 * Check if user has required permissions
 */
const requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      throw new AppError('Authentication required', 401);
    }

    // For now, all authenticated users have all permissions
    // This can be extended later with role-based permissions
    next();
  };
};

/**
 * Rate limiting for authentication endpoints
 */
const authRateLimit = (req, res, next) => {
  // This will be handled by the main rate limiter
  next();
};

/**
 * Validate user session
 */
const validateSession = catchAsync(async (req, res, next) => {
  if (!req.user) {
    throw new AppError('Session required', 401);
  }

  // Check if user session is still valid
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new AppError('User session expired', 401);
  }

  next();
});

module.exports = {
  authenticateToken,
  optionalAuth,
  requirePermission,
  authRateLimit,
  validateSession
};
