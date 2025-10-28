const mongoose = require('mongoose');
const User = require('../src/models/User');
require('dotenv').config();

/**
 * Simulate the exact GitHub OAuth callback that was failing
 */
async function simulateGitHubCallback() {
  try {
    console.log('🧪 Simulating GitHub OAuth Callback...\n');
    
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Database connected');
    
    // Simulate the exact user data that comes from GitHub OAuth
    const githubUserData = {
      id: '123456789',
      username: 'devlopersumit', // Your actual GitHub username
      displayName: 'Developer Sumit',
      email: null, // This is what was causing the error
      avatar: 'https://avatars.githubusercontent.com/u/123456789',
      accessToken: 'test_access_token',
      refreshToken: 'test_refresh_token'
    };
    
    console.log('📝 Simulating GitHub OAuth callback with user data:');
    console.log(`   Username: ${githubUserData.username}`);
    console.log(`   Email: ${githubUserData.email || 'null (this was causing the error)'}`);
    console.log(`   GitHub ID: ${githubUserData.id}`);
    
    // Test 1: Check if user exists by GitHub ID
    let dbUser = await User.findOne({ githubId: githubUserData.id });
    console.log(`\n🔍 Checking for existing user by GitHub ID: ${dbUser ? 'Found' : 'Not found'}`);
    
    if (!dbUser) {
      // Test 2: Check if user exists by email (for linking)
      dbUser = await User.findOne({ email: githubUserData.email });
      console.log(`🔍 Checking for existing user by email: ${dbUser ? 'Found' : 'Not found'}`);
      
      if (dbUser) {
        // Link existing user with GitHub
        console.log('🔗 Linking existing user with GitHub...');
        dbUser.githubId = githubUserData.id;
        dbUser.accessToken = githubUserData.accessToken;
        dbUser.refreshToken = githubUserData.refreshToken;
        dbUser.lastLogin = new Date();
        await dbUser.save();
        console.log('✅ Existing user linked with GitHub');
      } else {
        // Create new user - THIS IS WHERE THE ERROR WAS HAPPENING
        console.log('👤 Creating new GitHub OAuth user...');
        dbUser = new User({
          githubId: githubUserData.id,
          username: githubUserData.username,
          displayName: githubUserData.displayName,
          email: githubUserData.email, // This should now work (null)
          avatar: githubUserData.avatar,
          accessToken: githubUserData.accessToken,
          refreshToken: githubUserData.refreshToken,
          preferences: {
            darkMode: false,
            notifications: true
          }
        });
        
        await dbUser.save();
        console.log('✅ New GitHub OAuth user created successfully!');
        console.log(`   User ID: ${dbUser._id}`);
        console.log(`   Username: ${dbUser.username}`);
        console.log(`   Email: ${dbUser.email || 'null (working correctly)'}`);
      }
    } else {
      // Update existing user
      console.log('🔄 Updating existing GitHub OAuth user...');
      dbUser.accessToken = githubUserData.accessToken;
      dbUser.refreshToken = githubUserData.refreshToken;
      dbUser.lastLogin = new Date();
      await dbUser.save();
      console.log('✅ User updated successfully');
    }
    
    console.log('\n🎉 GitHub OAuth callback simulation completed successfully!');
    console.log('✅ The authentication should now work without errors');
    
    // Clean up test user
    await User.deleteOne({ githubId: githubUserData.id });
    console.log('🧹 Test user cleaned up');
    
  } catch (error) {
    console.error('❌ GitHub OAuth callback simulation failed:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Database disconnected');
  }
}

simulateGitHubCallback();
