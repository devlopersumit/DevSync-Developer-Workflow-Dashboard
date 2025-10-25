#!/usr/bin/env node

/**
 * Quick OAuth Test Script
 * Tests GitHub OAuth configuration
 */

require('dotenv').config();

console.log('🔍 Testing GitHub OAuth Configuration...\n');

// Check environment variables
const requiredVars = ['GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET'];
let allConfigured = true;

console.log('📋 Environment Variables:');
requiredVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: Set`);
  } else {
    console.log(`❌ ${varName}: NOT SET`);
    allConfigured = false;
  }
});

console.log('\n🔗 OAuth URLs:');
console.log(`GitHub OAuth URL: http://localhost:4000/auth/github`);
console.log(`Callback URL: http://localhost:4000/auth/github/callback`);
console.log(`Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);

if (allConfigured) {
  console.log('\n✅ OAuth configuration looks good!');
  console.log('\n🚀 Next steps:');
  console.log('1. Start backend: npm run dev');
  console.log('2. Test OAuth endpoint: curl http://localhost:4000/auth/test-oauth');
  console.log('3. Test OAuth flow: Go to http://localhost:5173/login');
} else {
  console.log('\n❌ OAuth not configured!');
  console.log('\n🔧 Setup steps:');
  console.log('1. Create GitHub OAuth app: https://github.com/settings/applications/new');
  console.log('2. Set callback URL: http://localhost:4000/auth/github/callback');
  console.log('3. Copy Client ID and Secret to .env file');
}

process.exit(allConfigured ? 0 : 1);
