const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['deployment_failed', 'build_failed', 'pr_merged', 'commit_pushed'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  read: {
    type: Boolean,
    default: false
  },
  metadata: {
    repoName: String,
    repoOwner: String,
    branch: String,
    commitSha: String,
    prNumber: Number,
    deploymentUrl: String
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Indexes for efficient querying
alertSchema.index({ user: 1, read: 1, createdAt: -1 });
alertSchema.index({ type: 1, severity: 1 });

module.exports = mongoose.model('Alert', alertSchema);
