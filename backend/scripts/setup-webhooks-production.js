#!/usr/bin/env node

/**
 * GitHub Webhook Setup Script for Production
 * 
 * This script helps you set up GitHub webhooks for your production Synclly application.
 */

const crypto = require('crypto');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 Synclly GitHub Webhook Setup - PRODUCTION\n');

// Get production URL from user
rl.question('Enter your production backend URL (e.g., https://your-app.vercel.app): ', (productionUrl) => {
  if (!productionUrl) {
    console.log('❌ Production URL is required!');
    rl.close();
    return;
  }

  // Generate a random webhook secret
  const webhookSecret = crypto.randomBytes(32).toString('hex');
  const webhookUrl = `${productionUrl}/api/webhooks/github`;

  console.log('\n📋 Production Setup Instructions:');
  console.log('1. Go to your GitHub repository settings');
  console.log('2. Navigate to Settings > Webhooks');
  console.log('3. Click "Add webhook"');
  console.log('4. Use the following configuration:\n');

  console.log('🔗 Webhook URL:');
  console.log(`   ${webhookUrl}\n`);

  console.log('🔐 Webhook Secret (add to your production environment variables):');
  console.log(`   GITHUB_WEBHOOK_SECRET=${webhookSecret}\n`);

  console.log('📝 Content Type:');
  console.log('   application/json\n');

  console.log('🎯 Events to subscribe to:');
  console.log('   ✅ Push');
  console.log('   ✅ Pull requests');
  console.log('   ✅ Deployment status');
  console.log('   ✅ Repository');
  console.log('   ✅ Issues\n');

  console.log('⚙️  Additional Settings:');
  console.log('   ✅ Active (checked)');
  console.log('   ✅ SSL verification (checked for production)');
  console.log('   ❌ Just the push event (unchecked)\n');

  console.log('🧪 Test your production webhook:');
  console.log(`   curl -X GET ${webhookUrl}/test\n`);

  console.log('📊 Check webhook health:');
  console.log(`   curl -X GET ${webhookUrl}/health\n`);

  console.log('🔧 Webhook configuration:');
  console.log(`   curl -X GET ${webhookUrl}/config\n`);

  console.log('🔒 Environment Variables to Set:');
  console.log('   Add these to your production environment (Vercel/Heroku/etc.):');
  console.log(`   GITHUB_WEBHOOK_SECRET=${webhookSecret}`);
  console.log(`   BACKEND_URL=${productionUrl}\n`);

  console.log('✨ After setup, your webhooks will provide real-time updates for:');
  console.log('   • New commits and pushes');
  console.log('   • Pull request events (open, close, merge)');
  console.log('   • Deployment status changes');
  console.log('   • Repository changes');
  console.log('   • Issue events\n');

  console.log('📚 For more information, visit:');
  console.log('   https://docs.github.com/en/developers/webhooks-and-events/webhooks\n');

  rl.question('Press Enter to continue...', () => {
    console.log('\n🎉 Production webhook setup instructions complete!');
    console.log('💡 Remember to add the webhook secret to your production environment variables');
    console.log('🔒 Make sure to enable SSL verification in GitHub webhook settings for production');
    rl.close();
  });
});

module.exports = {
  webhookUrl: null,
  webhookSecret: null
};
