/**
 * User validation schemas and middleware
 * Validates user input for registration and profile updates
 */

const Joi = require('joi');

// User registration validation schema
const userRegistrationSchema = Joi.object({
  username: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .required()
    .messages({
      'string.alphanum': 'Username must contain only alphanumeric characters',
      'string.min': 'Username must be at least 3 characters long',
      'string.max': 'Username must not exceed 30 characters',
      'any.required': 'Username is required'
    }),
  
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  
  displayName: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.min': 'Display name must be at least 2 characters long',
      'string.max': 'Display name must not exceed 50 characters',
      'any.required': 'Display name is required'
    })
});

// User profile update validation schema
const userUpdateSchema = Joi.object({
  displayName: Joi.string()
    .min(2)
    .max(50)
    .optional()
    .messages({
      'string.min': 'Display name must be at least 2 characters long',
      'string.max': 'Display name must not exceed 50 characters'
    }),
  
  email: Joi.string()
    .email()
    .optional()
    .messages({
      'string.email': 'Please provide a valid email address'
    }),
  
  bio: Joi.string()
    .max(500)
    .optional()
    .allow('')
    .messages({
      'string.max': 'Bio must not exceed 500 characters'
    }),
  
  location: Joi.string()
    .max(100)
    .optional()
    .allow('')
    .messages({
      'string.max': 'Location must not exceed 100 characters'
    }),
  
  website: Joi.string()
    .uri()
    .optional()
    .allow('')
    .messages({
      'string.uri': 'Please provide a valid website URL'
    })
});

// User preferences validation schema
const userPreferencesSchema = Joi.object({
  theme: Joi.string()
    .valid('light', 'dark', 'auto')
    .optional()
    .messages({
      'any.only': 'Theme must be light, dark, or auto'
    }),
  
  notifications: Joi.object({
    email: Joi.boolean().optional(),
    push: Joi.boolean().optional(),
    desktop: Joi.boolean().optional()
  }).optional(),
  
  privacy: Joi.object({
    profileVisibility: Joi.string()
      .valid('public', 'private')
      .optional()
      .messages({
        'any.only': 'Profile visibility must be public or private'
      }),
    
    showEmail: Joi.boolean().optional(),
    showLocation: Joi.boolean().optional()
  }).optional()
});

// Validation middleware factory
const createValidationMiddleware = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errorMessages = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Invalid input data',
        details: errorMessages
      });
    }

    // Replace req.body with validated and sanitized data
    req.body = value;
    next();
  };
};

// Export validation middlewares
module.exports = {
  validateUserRegistration: createValidationMiddleware(userRegistrationSchema),
  validateUserUpdate: createValidationMiddleware(userUpdateSchema),
  validateUserPreferences: createValidationMiddleware(userPreferencesSchema),
  
  // Export schemas for testing
  schemas: {
    userRegistrationSchema,
    userUpdateSchema,
    userPreferencesSchema
  }
};
