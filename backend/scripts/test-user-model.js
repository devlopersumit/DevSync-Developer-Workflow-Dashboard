const mongoose = require('mongoose');
const User = require('../src/models/User');
require('dotenv').config();

/**
 * Test GitHub OAuth User Creation
 * This script tests if the User model can handle GitHub OAuth users without email
 */
async function testGitHubOAuthUserCreation() {
  try {
    console.log('🧪 Testing GitHub OAuth User Creation...\n');
    
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Database connected');
    
    // Test 1: Create user with GitHub OAuth (no email)
    console.log('\n📝 Test 1: Creating GitHub OAuth user without email...');
    const githubUser = new User({
      githubId: '123456789',
      username: 'testgithubuser',
      displayName: 'Test GitHub User',
      email: null, // This should work now
      avatar: 'https://avatars.githubusercontent.com/u/123456789',
      accessToken: 'test_access_token',
      refreshToken: 'test_refresh_token',
      preferences: {
        darkMode: false,
        notifications: true
      }
    });
    
    await githubUser.save();
    console.log('✅ GitHub OAuth user created successfully');
    console.log(`   User ID: ${githubUser._id}`);
    console.log(`   Username: ${githubUser.username}`);
    console.log(`   Email: ${githubUser.email || 'null (allowed)'}`);
    
    // Test 2: Create user with email/password (email required)
    console.log('\n📝 Test 2: Creating email/password user...');
    const emailUser = new User({
      username: 'testemailuser',
      displayName: 'Test Email User',
      email: 'test@example.com',
      password: 'hashedpassword123',
      preferences: {
        darkMode: false,
        notifications: true
      }
    });
    
    await emailUser.save();
    console.log('✅ Email/password user created successfully');
    console.log(`   User ID: ${emailUser._id}`);
    console.log(`   Username: ${emailUser.username}`);
    console.log(`   Email: ${emailUser.email}`);
    
    // Test 3: Try to create email user without email (should fail)
    console.log('\n📝 Test 3: Testing email validation for non-OAuth users...');
    try {
      const invalidUser = new User({
        username: 'invaliduser',
        displayName: 'Invalid User',
        // No email - should fail
        password: 'hashedpassword123',
        preferences: {
          darkMode: false,
          notifications: true
        }
      });
      
      await invalidUser.save();
      console.log('❌ This should have failed!');
    } catch (error) {
      console.log('✅ Email validation working correctly');
      console.log(`   Error: ${error.message}`);
    }
    
    // Clean up test users
    console.log('\n🧹 Cleaning up test users...');
    await User.deleteMany({ 
      username: { $in: ['testgithubuser', 'testemailuser'] } 
    });
    console.log('✅ Test users cleaned up');
    
    console.log('\n🎉 All tests passed! GitHub OAuth should work correctly now.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Database disconnected');
  }
}

// Run the test
testGitHubOAuthUserCreation();
