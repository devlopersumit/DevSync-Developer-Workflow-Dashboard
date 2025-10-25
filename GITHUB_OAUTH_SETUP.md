# GitHub OAuth Setup Guide

## 🚀 **Quick Fix for GitHub OAuth 404 Error**

The 404 error occurs because GitHub OAuth is not properly configured. Follow these steps:

### 1. **Create GitHub OAuth App**

1. Go to: https://github.com/settings/applications/new
2. Fill in the details:
   - **Application name**: `Syncly`
   - **Homepage URL**: `http://localhost:5173`
   - **Authorization callback URL**: `http://localhost:4000/auth/github/callback`
3. Click "Register application"
4. Copy the **Client ID** and **Client Secret**

### 2. **Configure Environment Variables**

Create/update your `backend/.env` file:

```bash
# GitHub OAuth Configuration
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here
GITHUB_OAUTH_CALLBACK_URL=http://localhost:4000/auth/github/callback

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Database
MONGO_URI=mongodb://localhost:27017/syncly

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here

# Environment
NODE_ENV=development
PORT=4000
```

### 3. **Restart the Backend Server**

```bash
cd backend
npm run dev
```

### 4. **Test GitHub OAuth**

1. Go to: `http://localhost:5173/login`
2. Click "Continue with GitHub"
3. **Expected**: Redirect to GitHub OAuth → Back to dashboard

## 🔧 **Troubleshooting**

### **If you still get 404 errors:**

1. **Check environment variables**:
   ```bash
   # In backend directory
   cat .env | grep GITHUB
   ```

2. **Check backend logs**:
   ```bash
   # Look for OAuth configuration messages
   tail -f backend/logs/combined.log
   ```

3. **Test OAuth endpoint**:
   ```bash
   curl http://localhost:4000/auth/github
   ```

### **If GitHub OAuth is not configured:**

The app will show a fallback message and redirect to login with an error parameter.

### **Common Issues:**

1. **Wrong callback URL**: Must be exactly `http://localhost:4000/auth/github/callback`
2. **Missing environment variables**: Check `.env` file
3. **Server not restarted**: Restart backend after changing `.env`
4. **GitHub app not created**: Create OAuth app on GitHub first

## 📋 **Complete Setup Checklist**

- [ ] GitHub OAuth app created
- [ ] Client ID and Secret copied
- [ ] Environment variables set in `.env`
- [ ] Backend server restarted
- [ ] Frontend server running
- [ ] Test OAuth flow works

## 🎯 **Expected Flow**

1. **User clicks "Continue with GitHub"**
2. **Redirects to GitHub OAuth** (if configured)
3. **User authorizes app on GitHub**
4. **GitHub redirects back to callback**
5. **Backend processes OAuth**
6. **Redirects to dashboard with JWT token**
7. **User sees their GitHub repositories**

## 🚀 **Quick Test**

```bash
# 1. Start servers
cd backend && npm run dev
cd frontend && npm run dev

# 2. Test OAuth endpoint
curl http://localhost:4000/auth/github

# 3. Test in browser
# Go to http://localhost:5173/login
# Click "Continue with GitHub"
```

**Once configured, GitHub OAuth will work perfectly!** 🎉
