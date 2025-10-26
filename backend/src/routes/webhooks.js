const express = require('express');
const webhookController = require('../controllers/webhookController');
const logger = require('../utils/logger');

const router = express.Router();

// Middleware to parse raw body for webhook signature verification
router.use('/github', express.raw({ type: 'application/json' }));

// GitHub webhook endpoint
router.post('/github', 
  webhookController.verifySignature,
  webhookController.handleGitHubWebhook
);

// Test webhook endpoint
router.get('/test', webhookController.testWebhook);

// Health check for webhooks
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    webhooks: {
      github: 'enabled',
      slack: 'pending',
      email: 'pending'
    }
  });
});

// Webhook configuration info
router.get('/config', (req, res) => {
  const config = {
    github: {
      enabled: !!(process.env.GITHUB_WEBHOOK_SECRET),
      events: [
        'push',
        'pull_request', 
        'deployment_status',
        'repository',
        'issues'
      ],
      url: `${process.env.BACKEND_URL || 'http://localhost:4000'}/api/webhooks/github`
    },
    slack: {
      enabled: !!(process.env.SLACK_WEBHOOK_URL),
      url: process.env.SLACK_WEBHOOK_URL ? 'configured' : 'not configured'
    },
    email: {
      enabled: !!(process.env.SENDGRID_API_KEY),
      provider: 'SendGrid'
    }
  };

  res.status(200).json(config);
});

module.exports = router;
