const crypto = require('crypto');
const { AppError, catchAsync } = require('../utils/errorHandler');
const logger = require('../utils/logger');
const User = require('../models/User');
const Repo = require('../models/Repo');
const Alert = require('../models/Alert');

class WebhookController {
  // Verify GitHub webhook signature
  verifySignature(req, res, next) {
    const signature = req.headers['x-hub-signature-256'];
    const payload = JSON.stringify(req.body);
    const secret = process.env.GITHUB_WEBHOOK_SECRET;

    if (!signature || !secret) {
      return next(new AppError('Missing webhook signature or secret', 401));
    }

    const expectedSignature = `sha256=${crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex')}`;

    if (signature !== expectedSignature) {
      return next(new AppError('Invalid webhook signature', 401));
    }

    next();
  }

  // Handle GitHub webhook events
  handleGitHubWebhook = catchAsync(async (req, res) => {
    const { headers, body } = req;
    const event = headers['x-github-event'];
    const action = body.action;

    logger.info(`Received GitHub webhook: ${event} - ${action}`);

    try {
      switch (event) {
        case 'push':
          await this.handlePushEvent(body);
          break;
        case 'pull_request':
          await this.handlePullRequestEvent(body);
          break;
        case 'deployment_status':
          await this.handleDeploymentStatusEvent(body);
          break;
        case 'repository':
          await this.handleRepositoryEvent(body);
          break;
        case 'issues':
          await this.handleIssuesEvent(body);
          break;
        default:
          logger.info(`Unhandled webhook event: ${event}`);
      }

      res.status(200).json({ message: 'Webhook processed successfully' });
    } catch (error) {
      logger.error('Error processing webhook:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  });

  // Handle push events
  async handlePushEvent(payload) {
    const { repository, commits, pusher, ref } = payload;
    const repoName = repository.full_name;
    const branch = ref.replace('refs/heads/', '');

    logger.info(`Push event for ${repoName} on branch ${branch}`);

    // Update repository last activity
    await Repo.findOneAndUpdate(
      { fullName: repoName },
      { 
        lastActivity: new Date(),
        $inc: { commitCount: commits.length }
      },
      { upsert: true }
    );

    // Create alerts for important commits
    for (const commit of commits) {
      if (commit.message.includes('BREAKING') || commit.message.includes('FIX')) {
        await this.createAlert({
          type: 'commit',
          title: `Important commit in ${repoName}`,
          message: commit.message,
          repository: repoName,
          branch: branch,
          author: pusher.name,
          url: commit.url,
          priority: 'high'
        });
      }
    }

    // Emit real-time update to connected clients
    this.emitRealtimeUpdate('push', {
      repository: repoName,
      branch: branch,
      commits: commits.length,
      author: pusher.name
    });
  }

  // Handle pull request events
  async handlePullRequestEvent(payload) {
    const { action, pull_request, repository } = payload;
    const repoName = repository.full_name;
    const pr = pull_request;

    logger.info(`PR ${action} event for ${repoName}: #${pr.number}`);

    // Create alert for PR events
    const alertTypes = {
      'opened': { priority: 'medium', title: 'New Pull Request' },
      'closed': { priority: 'low', title: 'Pull Request Closed' },
      'merged': { priority: 'medium', title: 'Pull Request Merged' },
      'reopened': { priority: 'medium', title: 'Pull Request Reopened' }
    };

    const alertConfig = alertTypes[action];
    if (alertConfig) {
      await this.createAlert({
        type: 'pull_request',
        title: `${alertConfig.title} in ${repoName}`,
        message: `${pr.title} (#${pr.number})`,
        repository: repoName,
        author: pr.user.login,
        url: pr.html_url,
        priority: alertConfig.priority,
        metadata: {
          prNumber: pr.number,
          state: pr.state,
          action: action
        }
      });
    }

    // Emit real-time update
    this.emitRealtimeUpdate('pull_request', {
      repository: repoName,
      action: action,
      prNumber: pr.number,
      title: pr.title,
      author: pr.user.login
    });
  }

  // Handle deployment status events
  async handleDeploymentStatusEvent(payload) {
    const { deployment_status, deployment, repository } = payload;
    const repoName = repository.full_name;
    const status = deployment_status.state;

    logger.info(`Deployment status ${status} for ${repoName}`);

    // Create alert for deployment status
    const priority = status === 'error' || status === 'failure' ? 'high' : 'medium';
    
    await this.createAlert({
      type: 'deployment',
      title: `Deployment ${status} for ${repoName}`,
      message: `Deployment to ${deployment.environment} is ${status}`,
      repository: repoName,
      environment: deployment.environment,
      url: deployment_status.target_url,
      priority: priority,
      metadata: {
        status: status,
        environment: deployment.environment,
        deploymentId: deployment.id
      }
    });

    // Emit real-time update
    this.emitRealtimeUpdate('deployment', {
      repository: repoName,
      status: status,
      environment: deployment.environment,
      url: deployment_status.target_url
    });
  }

  // Handle repository events
  async handleRepositoryEvent(payload) {
    const { action, repository } = payload;
    const repoName = repository.full_name;

    logger.info(`Repository ${action} event for ${repoName}`);

    if (action === 'created') {
      // Add new repository to database
      await Repo.create({
        fullName: repoName,
        name: repository.name,
        owner: repository.owner.login,
        description: repository.description,
        language: repository.language,
        isPrivate: repository.private,
        createdAt: new Date(repository.created_at),
        lastActivity: new Date()
      });
    } else if (action === 'deleted') {
      // Remove repository from database
      await Repo.findOneAndDelete({ fullName: repoName });
    }

    // Emit real-time update
    this.emitRealtimeUpdate('repository', {
      repository: repoName,
      action: action
    });
  }

  // Handle issues events
  async handleIssuesEvent(payload) {
    const { action, issue, repository } = payload;
    const repoName = repository.full_name;

    logger.info(`Issue ${action} event for ${repoName}: #${issue.number}`);

    // Create alert for issue events
    const alertTypes = {
      'opened': { priority: 'medium', title: 'New Issue' },
      'closed': { priority: 'low', title: 'Issue Closed' },
      'reopened': { priority: 'medium', title: 'Issue Reopened' }
    };

    const alertConfig = alertTypes[action];
    if (alertConfig) {
      await this.createAlert({
        type: 'issue',
        title: `${alertConfig.title} in ${repoName}`,
        message: `${issue.title} (#${issue.number})`,
        repository: repoName,
        author: issue.user.login,
        url: issue.html_url,
        priority: alertConfig.priority,
        metadata: {
          issueNumber: issue.number,
          state: issue.state,
          action: action
        }
      });
    }

    // Emit real-time update
    this.emitRealtimeUpdate('issue', {
      repository: repoName,
      action: action,
      issueNumber: issue.number,
      title: issue.title,
      author: issue.user.login
    });
  }

  // Create alert in database
  async createAlert(alertData) {
    try {
      const alert = new Alert({
        ...alertData,
        createdAt: new Date(),
        isRead: false
      });
      await alert.save();
      logger.info(`Alert created: ${alertData.title}`);
    } catch (error) {
      logger.error('Error creating alert:', error);
    }
  }

  // Emit real-time update (placeholder for Socket.IO integration)
  emitRealtimeUpdate(eventType, data) {
    // TODO: Implement Socket.IO for real-time updates
    logger.info(`Real-time update: ${eventType}`, data);
  }

  // Test webhook endpoint
  testWebhook = catchAsync(async (req, res) => {
    res.status(200).json({
      message: 'Webhook endpoint is working',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV
    });
  });
}

module.exports = new WebhookController();
