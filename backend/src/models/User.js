const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // GitHub OAuth fields
  githubId: {
    type: String,
    unique: true,
    sparse: true // Allows null values but ensures uniqueness when present
  },
  accessToken: {
    type: String
  },
  refreshToken: {
    type: String
  },
  
  // Basic user fields
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  displayName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: function() {
      // Email is required only if user doesn't have GitHub OAuth
      return !this.githubId;
    },
    unique: true,
    sparse: true, // Allows null values but ensures uniqueness when present
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    select: false // Don't include password in queries by default
  },
  avatar: {
    type: String,
    default: ''
  },
  
  // Account status
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  
  // User preferences
  preferences: {
    darkMode: {
      type: Boolean,
      default: false
    },
    notifications: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true
});

// Index for faster queries
userSchema.index({ githubId: 1 });
userSchema.index({ username: 1 });
userSchema.index({ email: 1 });

// Virtual for user type
userSchema.virtual('authType').get(function() {
  return this.githubId ? 'github' : 'email';
});

// Ensure virtual fields are serialized
userSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('User', userSchema);
