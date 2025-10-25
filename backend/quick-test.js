#!/usr/bin/env node

/**
 * Quick OAuth Test
 * Tests if OAuth is properly configured
 */

require('dotenv').config();

console.log('🔍 Quick OAuth Test...\n');

// Check if required environment variables are set
const requiredVars = {
  'GITHUB_CLIENT_ID': process.env.GITHUB_CLIENT_ID,
  'GITHUB_CLIENT_SECRET': process.env.GITHUB_CLIENT_SECRET,
  'JWT_SECRET': process.env.JWT_SECRET,
  'MONGO_URI': process.env.MONGO_URI,
  'FRONTEND_URL': process.env.FRONTEND_URL
};

let allSet = true;

console.log('📋 Environment Variables:');
Object.entries(requiredVars).forEach(([key, value]) => {
  if (value) {
    console.log(`✅ ${key}: Set`);
  } else {
    console.log(`❌ ${key}: NOT SET`);
    allSet = false;
  }
});

console.log('\n🔗 OAuth URLs:');
console.log(`GitHub OAuth: http://localhost:4000/auth/github`);
console.log(`Callback URL: http://localhost:4000/auth/github/callback`);
console.log(`Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);

if (allSet) {
  console.log('\n✅ All environment variables are set!');
  console.log('\n🚀 Next steps:');
  console.log('1. Start backend: npm run dev');
  console.log('2. Test OAuth: curl http://localhost:4000/auth/test-oauth');
  console.log('3. Test OAuth flow: Go to http://localhost:5173/login');
} else {
  console.log('\n❌ Missing environment variables!');
  console.log('\n🔧 Please set the missing variables in your .env file');
}

process.exit(allSet ? 0 : 1);
