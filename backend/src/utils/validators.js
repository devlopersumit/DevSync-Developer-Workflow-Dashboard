const { body, param, query, validationResult } = require('express-validator');

/**
 * Handle validation errors
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'fail',
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

/**
 * User validation rules
 */
const validateUser = [
  body('username')
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Username can only contain letters, numbers, hyphens, and underscores'),
  
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  
  body('displayName')
    .isLength({ min: 1, max: 50 })
    .withMessage('Display name must be between 1 and 50 characters')
    .trim(),
  
  handleValidationErrors
];

/**
 * Preferences validation rules
 */
const validatePreferences = [
  body('darkMode')
    .optional()
    .isBoolean()
    .withMessage('Dark mode must be a boolean value'),
  
  body('notifications')
    .optional()
    .isBoolean()
    .withMessage('Notifications must be a boolean value'),
  
  handleValidationErrors
];

/**
 * MongoDB ObjectId validation
 */
const validateObjectId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),
  
  handleValidationErrors
];

/**
 * Pagination validation
 */
const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  
  handleValidationErrors
];

/**
 * GitHub repository validation
 */
const validateRepository = [
  body('owner')
    .isLength({ min: 1, max: 100 })
    .withMessage('Repository owner is required')
    .matches(/^[a-zA-Z0-9._-]+$/)
    .withMessage('Invalid repository owner format'),
  
  body('repo')
    .isLength({ min: 1, max: 100 })
    .withMessage('Repository name is required')
    .matches(/^[a-zA-Z0-9._-]+$/)
    .withMessage('Invalid repository name format'),
  
  handleValidationErrors
];

/**
 * Alert validation
 */
const validateAlert = [
  body('type')
    .isIn(['commit', 'pr', 'deployment', 'issue'])
    .withMessage('Alert type must be one of: commit, pr, deployment, issue'),
  
  body('message')
    .isLength({ min: 1, max: 500 })
    .withMessage('Alert message must be between 1 and 500 characters')
    .trim(),
  
  body('repository')
    .optional()
    .isLength({ min: 1, max: 200 })
    .withMessage('Repository must be between 1 and 200 characters'),
  
  handleValidationErrors
];

/**
 * Date range validation
 */
const validateDateRange = [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Start date must be a valid ISO 8601 date'),
  
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('End date must be a valid ISO 8601 date'),
  
  handleValidationErrors
];

module.exports = {
  validateUser,
  validatePreferences,
  validateObjectId,
  validatePagination,
  validateRepository,
  validateAlert,
  validateDateRange,
  handleValidationErrors
};
