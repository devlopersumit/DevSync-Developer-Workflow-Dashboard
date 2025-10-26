# GitHub Webhooks Setup Guide

This guide will help you set up GitHub webhooks for real-time updates in your Synclly Developer Workflow Dashboard.

## 🚀 Quick Setup

### 1. Run the Setup Script
```bash
cd backend
npm run setup-webhooks
```

This will generate a webhook secret and provide you with the complete setup instructions.

### 2. Add Environment Variables
Add the generated webhook secret to your `.env` file:
```env
GITHUB_WEBHOOK_SECRET=your_generated_secret_here
BACKEND_URL=http://localhost:4000
```

### 3. Configure GitHub Webhook
1. Go to your GitHub repository
2. Navigate to **Settings** > **Webhooks**
3. Click **"Add webhook"**
4. Use the following configuration:

| Setting | Value |
|---------|-------|
| **Payload URL** | `http://localhost:4000/api/webhooks/github` |
| **Content type** | `application/json` |
| **Secret** | `your_generated_secret_here` |
| **Events** | Select individual events: |
| | ✅ Push |
| | ✅ Pull requests |
| | ✅ Deployment status |
| | ✅ Repository |
| | ✅ Issues |
| **Active** | ✅ Checked |

## 🧪 Testing Your Webhooks

### Test Webhook Endpoint
```bash
curl -X GET http://localhost:4000/api/webhooks/test
```

### Check Webhook Health
```bash
curl -X GET http://localhost:4000/api/webhooks/health
```

### View Webhook Configuration
```bash
curl -X GET http://localhost:4000/api/webhooks/config
```

## 📊 What Webhooks Provide

### Real-time Updates
- **Push Events**: New commits, branch updates
- **Pull Request Events**: Open, close, merge, reopen
- **Deployment Events**: Success, failure, pending status
- **Repository Events**: Created, deleted, renamed
- **Issue Events**: Open, close, reopen, assign

### Automatic Alerts
- High-priority alerts for breaking changes
- Deployment failure notifications
- Important commit notifications
- Pull request activity updates

### Database Updates
- Repository activity tracking
- Commit count updates
- Last activity timestamps
- Real-time data synchronization

## 🔧 Webhook Events Handled

| Event | Description | Priority |
|-------|-------------|----------|
| `push` | New commits pushed | Medium |
| `pull_request` | PR opened/closed/merged | Medium |
| `deployment_status` | Deployment status changes | High |
| `repository` | Repository created/deleted | Low |
| `issues` | Issues opened/closed | Medium |

## 🛠️ Troubleshooting

### Common Issues

1. **Webhook not receiving events**
   - Check if your server is running
   - Verify the webhook URL is correct
   - Ensure SSL verification is disabled for local development

2. **Invalid signature errors**
   - Verify the webhook secret matches in both GitHub and your `.env` file
   - Check that the secret is properly configured

3. **Events not being processed**
   - Check server logs for error messages
   - Verify the webhook events are selected in GitHub
   - Ensure your database is connected

### Debug Commands

```bash
# Check webhook configuration
curl -X GET http://localhost:4000/api/webhooks/config

# Test webhook endpoint
curl -X GET http://localhost:4000/api/webhooks/test

# Check server health
curl -X GET http://localhost:4000/health
```

## 🔒 Security Notes

- **Webhook Secret**: Always use a strong, random secret
- **HTTPS**: Use HTTPS in production for webhook URLs
- **Signature Verification**: All webhooks are verified using HMAC-SHA256
- **Rate Limiting**: Webhook endpoints have rate limiting enabled

## 📈 Monitoring

### Logs
Webhook events are logged with the following information:
- Event type and action
- Repository name
- User who triggered the event
- Timestamp
- Processing status

### Alerts
High-priority events automatically create alerts in the database:
- Breaking changes in commits
- Deployment failures
- Critical pull request events

## 🚀 Production Deployment

For production deployment:

1. **Update webhook URL** to your production domain
2. **Enable SSL verification** in GitHub webhook settings
3. **Use HTTPS** for all webhook URLs
4. **Monitor webhook delivery** in GitHub webhook settings
5. **Set up proper logging** and monitoring

## 📚 Additional Resources

- [GitHub Webhooks Documentation](https://docs.github.com/en/developers/webhooks-and-events/webhooks)
- [Webhook Security Best Practices](https://docs.github.com/en/developers/webhooks-and-events/webhooks/securing-your-webhooks)
- [Synclly Documentation](./README.md)

---

**Need help?** Check the [troubleshooting section](#-troubleshooting) or create an issue in the repository.
