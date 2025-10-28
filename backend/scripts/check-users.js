const mongoose = require('mongoose');
const User = require('../src/models/User');
require('dotenv').config();

/**
 * Check existing users and handle GitHub OAuth properly
 */
async function checkAndFixUsers() {
  try {
    console.log('🔍 Checking existing users in database...\n');
    
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Database connected');
    
    // Get all users
    const users = await User.find({});
    console.log(`📊 Total users in database: ${users.length}`);
    
    users.forEach((user, index) => {
      console.log(`\n👤 User ${index + 1}:`);
      console.log(`   ID: ${user._id}`);
      console.log(`   Username: ${user.username}`);
      console.log(`   Email: ${user.email || 'null'}`);
      console.log(`   GitHub ID: ${user.githubId || 'not linked'}`);
      console.log(`   Auth Type: ${user.githubId ? 'GitHub OAuth' : 'Email/Password'}`);
    });
    
    // Check if there's already a user with username "devlopersumit"
    const existingUser = await User.findOne({ username: 'devlopersumit' });
    if (existingUser) {
      console.log('\n🔍 Found existing user with username "devlopersumit":');
      console.log(`   ID: ${existingUser._id}`);
      console.log(`   Email: ${existingUser.email || 'null'}`);
      console.log(`   GitHub ID: ${existingUser.githubId || 'not linked'}`);
      
      if (!existingUser.githubId) {
        console.log('\n🔗 Linking existing user with GitHub OAuth...');
        existingUser.githubId = '123456789'; // Your GitHub ID
        existingUser.accessToken = 'test_access_token';
        existingUser.refreshToken = 'test_refresh_token';
        existingUser.lastLogin = new Date();
        await existingUser.save();
        console.log('✅ User linked with GitHub OAuth successfully!');
      } else {
        console.log('✅ User is already linked with GitHub OAuth');
      }
    } else {
      console.log('\n👤 No existing user found with username "devlopersumit"');
      console.log('✅ You can create a new GitHub OAuth user');
    }
    
    console.log('\n🎉 User check completed successfully!');
    
  } catch (error) {
    console.error('❌ Error checking users:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Database disconnected');
  }
}

checkAndFixUsers();
