const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Clear MongoDB model cache and restart server
 */
async function clearModelCache() {
  try {
    console.log('🧹 Clearing MongoDB model cache...');
    
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Database connected');
    
    // Clear all model caches
    mongoose.models = {};
    mongoose.modelSchemas = {};
    
    console.log('✅ Model cache cleared');
    
    // Test the User model after cache clear
    const User = require('../src/models/User');
    
    // Test creating a GitHub user without email
    const testUser = new User({
      githubId: '123456789',
      username: 'cachetestuser',
      displayName: 'Cache Test User',
      email: null,
      preferences: {
        darkMode: false,
        notifications: true
      }
    });
    
    await testUser.save();
    console.log('✅ GitHub OAuth user created successfully after cache clear');
    console.log(`   User ID: ${testUser._id}`);
    console.log(`   Email: ${testUser.email || 'null (working correctly)'}`);
    
    // Clean up
    await User.deleteOne({ _id: testUser._id });
    console.log('✅ Test user cleaned up');
    
    console.log('\n🎉 Model cache cleared successfully!');
    console.log('🚀 You can now restart your server with: npm run dev');
    
  } catch (error) {
    console.error('❌ Error clearing model cache:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Database disconnected');
  }
}

clearModelCache();
