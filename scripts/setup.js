#!/usr/bin/env node

/**
 * DevSync Development Setup Script
 * Automates the setup process for new developers
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

const logStep = (step, message) => {
  log(`\n${colors.bold}[${step}]${colors.reset} ${message}`, 'blue');
};

const checkNodeVersion = () => {
  const nodeVersion = process.version;
  const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
  
  if (majorVersion < 16) {
    log('❌ Node.js version 16 or higher is required', 'red');
    log(`Current version: ${nodeVersion}`, 'yellow');
    process.exit(1);
  }
  
  log(`✅ Node.js version: ${nodeVersion}`, 'green');
};

const createEnvFiles = () => {
  logStep('1', 'Creating environment files...');
  
  // Backend .env
  const backendEnvPath = path.join(__dirname, '..', 'backend', '.env');
  if (!fs.existsSync(backendEnvPath)) {
    const backendEnvContent = `MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/devsync
JWT_SECRET=your-super-secret-jwt-key-here
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_OAUTH_CALLBACK_URL=http://localhost:4000/auth/github/callback
FRONTEND_URL=http://localhost:5173
VERCEL_API_TOKEN=your-vercel-api-token
PORT=4000`;
    
    fs.writeFileSync(backendEnvPath, backendEnvContent);
    log('✅ Created backend/.env', 'green');
  } else {
    log('⚠️  backend/.env already exists', 'yellow');
  }
  
  // Frontend .env
  const frontendEnvPath = path.join(__dirname, '..', 'frontend', '.env');
  if (!fs.existsSync(frontendEnvPath)) {
    const frontendEnvContent = `VITE_API_URL=http://localhost:4000`;
    
    fs.writeFileSync(frontendEnvPath, frontendEnvContent);
    log('✅ Created frontend/.env', 'green');
  } else {
    log('⚠️  frontend/.env already exists', 'yellow');
  }
};

const installDependencies = () => {
  logStep('2', 'Installing dependencies...');
  
  try {
    log('Installing root dependencies...', 'blue');
    execSync('npm install', { stdio: 'inherit' });
    
    log('Installing backend dependencies...', 'blue');
    execSync('cd backend && npm install', { stdio: 'inherit' });
    
    log('Installing frontend dependencies...', 'blue');
    execSync('cd frontend && npm install', { stdio: 'inherit' });
    
    log('✅ All dependencies installed successfully', 'green');
  } catch (error) {
    log('❌ Failed to install dependencies', 'red');
    log(error.message, 'red');
    process.exit(1);
  }
};

const displayNextSteps = () => {
  logStep('3', 'Setup completed successfully! 🎉');
  
  log('\n📋 Next Steps:', 'bold');
  log('1. Update backend/.env with your MongoDB URI and GitHub OAuth credentials', 'yellow');
  log('2. Update frontend/.env if needed', 'yellow');
  log('3. Start the development servers:', 'yellow');
  log('   npm run dev', 'green');
  log('4. Open your browser:', 'yellow');
  log('   Frontend: http://localhost:5173', 'green');
  log('   Backend: http://localhost:4000', 'green');
  log('   Health Check: http://localhost:4000/health', 'green');
  
  log('\n📚 Documentation:', 'bold');
  log('• README.md - Complete setup guide', 'blue');
  log('• API Documentation - Available at /health endpoint', 'blue');
  
  log('\n🐛 Troubleshooting:', 'bold');
  log('• Check that MongoDB is accessible', 'yellow');
  log('• Verify GitHub OAuth credentials', 'yellow');
  log('• Ensure ports 4000 and 5173 are available', 'yellow');
};

const main = () => {
  log('🚀 DevSync Development Setup', 'bold');
  log('============================', 'bold');
  
  checkNodeVersion();
  createEnvFiles();
  installDependencies();
  displayNextSteps();
};

main();
