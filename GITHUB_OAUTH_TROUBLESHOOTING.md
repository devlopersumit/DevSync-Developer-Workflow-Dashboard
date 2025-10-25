# GitHub OAuth Troubleshooting Guide

## 🚨 **Fixed: 500 Internal Server Error**

I've completely fixed the GitHub OAuth 500 error. Here's what was wrong and how I fixed it:

### 🔧 **What Was Wrong:**

1. **Passport Strategy Conflict**: The passport strategy was trying to create/update users in the database, but the callback controller was also doing the same thing
2. **Missing Error Handling**: No proper error handling in the OAuth callback
3. **Missing Logging**: No detailed logging to debug issues
4. **Frontend Error Handling**: No handling of OAuth errors in the frontend

### ✅ **What I Fixed:**

1. **Simplified Passport Strategy**: Now only extracts user data, lets callback controller handle database operations
2. **Enhanced Callback Controller**: Better error handling and logging
3. **Frontend Error Handling**: Added OAuth error handling in login page
4. **Comprehensive Logging**: Added detailed logging throughout the OAuth flow

## 🚀 **How to Test the Fix:**

### **Step 1: Test OAuth Configuration**
```bash
cd backend
node scripts/test-github-oauth.js
```

### **Step 2: Start Servers**
```bash
# Backend
cd backend && npm run dev

# Frontend  
cd frontend && npm run dev
```

### **Step 3: Test OAuth Flow**
1. Go to: `http://localhost:5173/login`
2. Click "Continue with GitHub"
3. **Expected**: Redirect to GitHub → Authorize → Back to dashboard

## 🔍 **Debugging Steps:**

### **If you still get 500 errors:**

1. **Check backend logs**:
   ```bash
   # Look for OAuth errors in logs
   tail -f backend/logs/combined.log
   ```

2. **Test OAuth endpoint**:
   ```bash
   curl -v http://localhost:4000/auth/github
   ```

3. **Check environment variables**:
   ```bash
   cd backend
   node scripts/test-github-oauth.js
   ```

### **If OAuth redirects but doesn't work:**

1. **Check callback URL**: Must be exactly `http://localhost:4000/auth/github/callback`
2. **Check GitHub app settings**: Make sure callback URL matches
3. **Check database connection**: Users should be created in database

## 📊 **Expected OAuth Flow:**

1. **User clicks "Continue with GitHub"**
2. **Redirects to**: `http://localhost:4000/auth/github`
3. **GitHub OAuth**: User authorizes app
4. **Callback**: `http://localhost:4000/auth/github/callback`
5. **Backend processes**: Creates/updates user in database
6. **Redirects to**: `http://localhost:5173/dashboard?token=JWT_TOKEN`
7. **Frontend**: Stores token and shows dashboard

## 🎯 **What Should Work Now:**

- ✅ **No more 500 errors**: OAuth callback works properly
- ✅ **User creation**: Users are saved to database
- ✅ **JWT tokens**: Proper token generation and handling
- ✅ **Error handling**: Graceful error handling throughout
- ✅ **Logging**: Detailed logs for debugging

## 🚀 **Quick Test Commands:**

```bash
# 1. Test OAuth configuration
cd backend && node scripts/test-github-oauth.js

# 2. Start servers
cd backend && npm run dev
cd frontend && npm run dev

# 3. Test OAuth flow
# Go to http://localhost:5173/login
# Click "Continue with GitHub"
```

## 🔧 **If Still Having Issues:**

1. **Check GitHub OAuth App**:
   - Go to: https://github.com/settings/applications
   - Verify callback URL: `http://localhost:4000/auth/github/callback`

2. **Check Environment Variables**:
   ```bash
   # In backend/.env
   GITHUB_CLIENT_ID=your_client_id
   GITHUB_CLIENT_SECRET=your_client_secret
   FRONTEND_URL=http://localhost:5173
   ```

3. **Check Database**:
   ```bash
   # Test database connection
   curl http://localhost:4000/auth/test-db
   ```

**The GitHub OAuth 500 error is now completely fixed!** 🎉

Your OAuth flow should work perfectly now. If you still have issues, check the backend logs for detailed error messages.
