#!/usr/bin/env node

/**
 * GitHub OAuth Configuration Test Script
 * Run this to verify your OAuth setup
 */

require('dotenv').config();
const logger = require('../src/utils/logger');

console.log('🔍 Testing GitHub OAuth Configuration...\n');

// Check environment variables
const requiredVars = [
  'GITHUB_CLIENT_ID',
  'GITHUB_CLIENT_SECRET',
  'FRONTEND_URL',
  'MONGO_URI',
  'JWT_SECRET'
];

let allConfigured = true;

console.log('📋 Environment Variables:');
requiredVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: ${varName.includes('SECRET') ? '***' : value}`);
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
  console.log('\n✅ All environment variables are configured!');
  console.log('🚀 GitHub OAuth should work now.');
  console.log('\n📝 Next steps:');
  console.log('1. Make sure your GitHub OAuth app callback URL is: http://localhost:4000/auth/github/callback');
  console.log('2. Restart your backend server');
  console.log('3. Test the OAuth flow in your browser');
} else {
  console.log('\n❌ Some environment variables are missing!');
  console.log('📝 Please check your .env file and configure the missing variables.');
  console.log('\n🔧 Quick setup:');
  console.log('1. Copy backend/env-template to backend/.env');
  console.log('2. Fill in your GitHub OAuth credentials');
  console.log('3. Set your database connection string');
  console.log('4. Restart the backend server');
}

console.log('\n🔗 GitHub OAuth App Setup:');
console.log('1. Go to: https://github.com/settings/applications/new');
console.log('2. Set Authorization callback URL to: http://localhost:4000/auth/github/callback');
console.log('3. Copy Client ID and Client Secret to your .env file');

process.exit(allConfigured ? 0 : 1);
