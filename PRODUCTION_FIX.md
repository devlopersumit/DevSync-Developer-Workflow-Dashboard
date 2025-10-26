#!/usr/bin/env node

/**
 * Production Configuration Fix Script
 * 
 * This script helps you fix the authentication issues in production.
 */

console.log('🔧 Synclly Production Configuration Fix\n');

console.log('📋 Issues Found:');
console.log('1. Frontend API URL pointing to localhost instead of production backend');
console.log('2. OAuth redirect URLs not configured for production\n');

console.log('🚀 Quick Fix Instructions:\n');

console.log('1️⃣ FRONTEND CONFIGURATION:');
console.log('   Create frontend/.env file with:');
console.log('   VITE_API_URL=https://syncly-backend-uh17.onrender.com\n');

console.log('2️⃣ BACKEND ENVIRONMENT VARIABLES (in Render dashboard):');
console.log('   Add/Update these variables:');
console.log('   FRONTEND_URL=https://synclly.vercel.app');
console.log('   GITHUB_OAUTH_CALLBACK_URL=https://syncly-backend-uh17.onrender.com/auth/github/callback');
console.log('   BACKEND_URL=https://syncly-backend-uh17.onrender.com\n');

console.log('3️⃣ GITHUB OAUTH APP CONFIGURATION:');
console.log('   Go to https://github.com/settings/applications/new');
console.log('   Update your OAuth app with:');
console.log('   Authorization callback URL: https://syncly-backend-uh17.onrender.com/auth/github/callback\n');

console.log('4️⃣ TEST THE FIXES:');
console.log('   • Email/Password signup should work');
console.log('   • OAuth should redirect to frontend after login');
console.log('   • Dashboard should load properly\n');

console.log('🔍 DEBUGGING COMMANDS:');
console.log('   Test backend health:');
console.log('   curl -X GET https://syncly-backend-uh17.onrender.com/health\n');
console.log('   Test OAuth config:');
console.log('   curl -X GET https://syncly-backend-uh17.onrender.com/auth/test-oauth\n');

console.log('✨ After applying these fixes, your authentication should work perfectly!');
