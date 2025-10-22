const mongoose = require('mongoose');

const repoSchema = new mongoose.Schema({
  githubId: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  fullName: {
    type: String,
    required: true
  },
  owner: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  private: {
    type: Boolean,
    default: false
  },
  language: {
    type: String
  },
  stars: {
    type: Number,
    default: 0
  },
  forks: {
    type: Number,
    default: 0
  },
  openIssues: {
    type: Number,
    default: 0
  },
  defaultBranch: {
    type: String,
    default: 'main'
  },
  lastUpdated: {
    type: Date
  },
  url: {
    type: String,
    required: true
  },
  cloneUrl: {
    type: String
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Indexes for better performance
repoSchema.index({ user: 1, name: 1 });
repoSchema.index({ fullName: 1 });
repoSchema.index({ language: 1 });

module.exports = mongoose.model('Repo', repoSchema);
