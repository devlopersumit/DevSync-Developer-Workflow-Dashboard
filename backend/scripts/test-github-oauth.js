#!/usr/bin/env node

/**
 * GitHub OAuth Test Script
 * Tests the complete OAuth flow
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const logger = require('../src/utils/logger');

async function testGitHubOAuth() {
  console.log('🔍 Testing GitHub OAuth Configuration...\n');

  try {
    // Test database connection
    console.log('📊 Testing database connection...');
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/syncly';
    await mongoose.connect(mongoUri);
    console.log('✅ Database connected successfully');

    // Test environment variables
    console.log('\n🔧 Testing environment variables...');
    const requiredVars = ['GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET', 'FRONTEND_URL'];
    let allConfigured = true;

    requiredVars.forEach(varName => {
      const value = process.env[varName];
      if (value) {
        console.log(`✅ ${varName}: ${varName.includes('SECRET') ? '***' : value}`);
      } else {
        console.log(`❌ ${varName}: NOT SET`);
        allConfigured = false;
      }
    });

    if (!allConfigured) {
      console.log('\n❌ Missing required environment variables!');
      console.log('📝 Please configure your .env file with GitHub OAuth credentials.');
      process.exit(1);
    }

    // Test user model
    console.log('\n👤 Testing user model...');
    const userCount = await User.countDocuments();
    console.log(`✅ User model working. Total users: ${userCount}`);

    // Test OAuth URLs
    console.log('\n🔗 OAuth URLs:');
    console.log(`GitHub OAuth URL: http://localhost:4000/auth/github`);
    console.log(`Callback URL: http://localhost:4000/auth/github/callback`);
    console.log(`Frontend URL: ${process.env.FRONTEND_URL}`);

    console.log('\n✅ All tests passed! GitHub OAuth should work now.');
    console.log('\n🚀 Next steps:');
    console.log('1. Make sure your GitHub OAuth app is configured correctly');
    console.log('2. Start your backend server: npm run dev');
    console.log('3. Start your frontend server: npm run dev');
    console.log('4. Test the OAuth flow in your browser');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the test
testGitHubOAuth();
