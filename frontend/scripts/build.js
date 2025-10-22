#!/usr/bin/env node

/**
 * Custom build script for DevSync Frontend
 * This script handles build optimization and asset management
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting DevSync Frontend build process...');

try {
  // Check if .env file exists
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) {
    console.log('⚠️  No .env file found, using default values');
  }

  // Run Vite build
  console.log('📦 Building with Vite...');
  execSync('npm run build', { stdio: 'inherit' });

  // Check if build was successful
  const distPath = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(distPath)) {
    console.log('✅ Build completed successfully');
    
    // Get build size
    const getSize = (dir) => {
      let size = 0;
      const files = fs.readdirSync(dir);
      files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
          size += getSize(filePath);
        } else {
          size += stat.size;
        }
      });
      return size;
    };

    const buildSize = getSize(distPath);
    const buildSizeMB = (buildSize / 1024 / 1024).toFixed(2);
    console.log(`📊 Build size: ${buildSizeMB} MB`);

    // List main files
    console.log('📁 Build output:');
    const listFiles = (dir, prefix = '') => {
      const files = fs.readdirSync(dir);
      files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
          console.log(`${prefix}📁 ${file}/`);
          listFiles(filePath, prefix + '  ');
        } else {
          const size = (stat.size / 1024).toFixed(2);
          console.log(`${prefix}📄 ${file} (${size} KB)`);
        }
      });
    };

    listFiles(distPath);

  } else {
    console.error('❌ Build failed - dist directory not found');
    process.exit(1);
  }

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

console.log('🎉 DevSync Frontend build completed successfully!');
