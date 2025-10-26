#!/usr/bin/env node

/**
 * GitHub Webhook Setup Script
 * 
 * This script helps you set up GitHub webhooks for your Synclly application.
 * It provides instructions and generates the webhook URL for you.
 */

const crypto = require('crypto');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 Synclly GitHub Webhook Setup\n');

// Generate a random webhook secret
const webhookSecret = crypto.randomBytes(32).toString('hex');

console.log('📋 Setup Instructions:');
console.log('1. Go to your GitHub repository settings');
console.log('2. Navigate to Settings > Webhooks');
console.log('3. Click "Add webhook"');
console.log('4. Use the following configuration:\n');

const backendUrl = process.env.BACKEND_URL || 'http://localhost:4000';
const webhookUrl = `${backendUrl}/api/webhooks/github`;

console.log('🔗 Webhook URL:');
console.log(`   ${webhookUrl}\n`);

console.log('🔐 Webhook Secret (add to your .env file):');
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
console.log('   ❌ SSL verification (unchecked for local development)');
console.log('   ❌ Just the push event (unchecked)\n');

console.log('🧪 Test your webhook:');
console.log(`   curl -X GET ${backendUrl}/api/webhooks/test\n`);

console.log('📊 Check webhook health:');
console.log(`   curl -X GET ${backendUrl}/api/webhooks/health\n`);

console.log('🔧 Webhook configuration:');
console.log(`   curl -X GET ${backendUrl}/api/webhooks/config\n`);

console.log('✨ After setup, your webhooks will provide real-time updates for:');
console.log('   • New commits and pushes');
console.log('   • Pull request events (open, close, merge)');
console.log('   • Deployment status changes');
console.log('   • Repository changes');
console.log('   • Issue events\n');

console.log('📚 For more information, visit:');
console.log('   https://docs.github.com/en/developers/webhooks-and-events/webhooks\n');

rl.question('Press Enter to continue...', () => {
  console.log('\n🎉 Webhook setup instructions complete!');
  console.log('💡 Remember to add the webhook secret to your .env file');
  rl.close();
});

module.exports = {
  webhookUrl,
  webhookSecret
};
