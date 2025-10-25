# 🚀 Syncly Deployment Guide

Complete guide to deploy Syncly - Backend on Render, Frontend on Vercel.

---

## 📋 **Pre-Deployment Checklist**

Before deploying, make sure you have:

- [ ] GitHub account
- [ ] Render account (https://render.com)
- [ ] Vercel account (https://vercel.com)
- [ ] MongoDB Atlas account (https://mongodb.com/cloud/atlas)
- [ ] GitHub OAuth App credentials
- [ ] Vercel API token (optional, for deployment features)
- [ ] Code pushed to GitHub repository

---

## 🗄️ **Step 1: Set Up MongoDB Atlas (Database)**

### 1.1 Create MongoDB Cluster

1. Go to https://mongodb.com/cloud/atlas
2. Click **"Sign Up"** or **"Log In"**
3. Click **"Build a Database"**
4. Select **"M0 FREE"** tier
5. Choose your cloud provider and region (closest to your users)
6. Click **"Create Cluster"**

### 1.2 Create Database User

1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Username: `syncly-admin` (or any name)
5. **Generate a secure password** and **SAVE IT**
6. Database User Privileges: **"Read and write to any database"**
7. Click **"Add User"**

### 1.3 Whitelist IP Addresses

1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for Render/Vercel)
4. IP Address: `0.0.0.0/0`
5. Click **"Confirm"**

### 1.4 Get Connection String

1. Go to **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Click **"Connect your application"**
4. Copy the connection string (looks like this):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **Replace `<username>` and `<password>`** with your actual credentials
6. **Add database name** before the `?`:
   ```
   mongodb+srv://syncly-admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/syncly?retryWrites=true&w=majority
   ```
7. **Save this connection string** - you'll need it for Render!

---

## 🎨 **Step 2: Deploy Backend to Render**

### 2.1 Prepare Your Repository

Make sure your code is pushed to GitHub:

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2.2 Create Render Web Service

1. Go to https://render.com
2. Click **"Sign Up"** or **"Log In"** (use GitHub)
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repository
5. Select your **Syncly** repository

### 2.3 Configure Backend Service

Fill in the deployment settings:

**Basic Settings:**
- **Name:** `syncly-backend` (or any name)
- **Region:** Choose closest to your users
- **Branch:** `main`
- **Root Directory:** `backend`
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Instance Type:**
- Select **"Free"** (for now)

### 2.4 Add Environment Variables

Click **"Advanced"** → **"Add Environment Variable"**

Add these variables:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGO_URI` | `mongodb+srv://syncly-admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/syncly?retryWrites=true&w=majority` |
| `JWT_SECRET` | `your_super_secret_jwt_key_here_make_it_long_and_random` |
| `GITHUB_CLIENT_ID` | Your GitHub OAuth Client ID |
| `GITHUB_CLIENT_SECRET` | Your GitHub OAuth Client Secret |
| `GITHUB_OAUTH_CALLBACK_URL` | `https://syncly-backend.onrender.com/auth/github/callback` |
| `FRONTEND_URL` | `https://syncly.vercel.app` (you'll get this from Vercel) |
| `PORT` | `4000` |
| `VERCEL_API_TOKEN` | Your Vercel API token (optional) |

**⚠️ Important Notes:**
- Replace `syncly-backend` with your actual Render service name
- Replace `syncly.vercel.app` with your actual Vercel domain (you'll update this later)
- Generate a strong JWT_SECRET (at least 32 characters)

### 2.5 Deploy

1. Click **"Create Web Service"**
2. Wait for deployment (takes 3-5 minutes)
3. Once deployed, you'll get a URL like: `https://syncly-backend.onrender.com`
4. **Copy this URL** - you'll need it for Vercel!

### 2.6 Test Backend

Visit your backend URL with `/health` at the end:
```
https://syncly-backend.onrender.com/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Syncly Backend is running",
  ...
}
```

✅ **Backend deployed successfully!**

---

## ⚡ **Step 3: Deploy Frontend to Vercel**

### 3.1 Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 3.2 Deploy via Vercel Dashboard

1. Go to https://vercel.com
2. Click **"Sign Up"** or **"Log In"** (use GitHub)
3. Click **"Add New..."** → **"Project"**
4. Click **"Import"** on your Syncly repository

### 3.3 Configure Frontend Deployment

**Project Settings:**
- **Framework Preset:** `Vite`
- **Root Directory:** `frontend`
- **Build Command:** `npm run build` (auto-detected)
- **Output Directory:** `dist` (auto-detected)
- **Install Command:** `npm install` (auto-detected)

### 3.4 Add Environment Variables

Click **"Environment Variables"** and add:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://syncly-backend.onrender.com` |

**Replace** `syncly-backend.onrender.com` with your actual Render backend URL!

### 3.5 Deploy

1. Click **"Deploy"**
2. Wait for deployment (takes 1-2 minutes)
3. You'll get a URL like: `https://syncly-abc123.vercel.app`
4. Vercel will also give you a production domain like: `https://syncly.vercel.app`

### 3.6 Get Your Vercel Domain

1. Go to your project settings
2. Go to **"Domains"** tab
3. You'll see domains like:
   - `syncly-abc123.vercel.app`
   - `syncly.vercel.app` (if you add custom domain)
4. **Copy your main domain**

✅ **Frontend deployed successfully!**

---

## 🔄 **Step 4: Update Environment Variables**

### 4.1 Update Backend (Render)

Now that you have your Vercel domain, update your backend:

1. Go to Render dashboard
2. Select your backend service
3. Go to **"Environment"**
4. Update `FRONTEND_URL` to your actual Vercel domain:
   ```
   https://syncly.vercel.app
   ```
5. Click **"Save Changes"**
6. Service will automatically redeploy

### 4.2 Update GitHub OAuth Callback URL

1. Go to https://github.com/settings/developers
2. Select your OAuth App
3. Update **Authorization callback URL** to:
   ```
   https://syncly-backend.onrender.com/auth/github/callback
   ```
4. Update **Homepage URL** to:
   ```
   https://syncly.vercel.app
   ```
5. Click **"Update application"**

---

## ✅ **Step 5: Test Your Deployed App**

### 5.1 Test Frontend

1. Visit your Vercel URL: `https://syncly.vercel.app`
2. You should see the landing page
3. Click **"Sign In"**

### 5.2 Test Backend Connection

1. Open browser console (F12)
2. Check for any CORS errors
3. API calls should go to your Render backend

### 5.3 Test Authentication

1. Try **email/password signup**
2. Try **GitHub OAuth login**
3. Check if you can see your GitHub repos
4. Check if deployments load (if Vercel token is configured)

### 5.4 Test All Features

- [ ] Dashboard loads
- [ ] Repositories page loads
- [ ] Pull Requests page loads
- [ ] Deployments page loads
- [ ] Profile page works
- [ ] Settings page works
- [ ] Dark mode toggle works

---

## 🐛 **Troubleshooting**

### Backend Issues

**Issue: MongoDB Connection Error**
```
Solution: Check MONGO_URI is correct and IP whitelist is set to 0.0.0.0/0
```

**Issue: JWT errors**
```
Solution: Make sure JWT_SECRET is set in Render environment variables
```

**Issue: GitHub OAuth fails**
```
Solution: 
1. Check GITHUB_OAUTH_CALLBACK_URL matches GitHub OAuth settings
2. Must be: https://YOUR_RENDER_URL/auth/github/callback
3. Update GitHub OAuth app with new callback URL
```

### Frontend Issues

**Issue: API calls fail / CORS errors**
```
Solution: 
1. Check VITE_API_URL in Vercel environment variables
2. Make sure it points to your Render backend URL
3. Redeploy after changing env variables
```

**Issue: "Cannot read properties of undefined"**
```
Solution: Backend environment variables might be missing. Check Render logs.
```

### Render Free Tier Notes

⚠️ **Important:** Render free tier services:
- Spin down after 15 minutes of inactivity
- Take 30-50 seconds to wake up on first request
- This is normal behavior for free tier

**Solutions:**
1. Upgrade to paid tier ($7/month) for always-on
2. Use a service like UptimeRobot to ping your backend every 10 minutes
3. Accept the cold start delay

---

## 🎯 **Post-Deployment**

### Custom Domain (Optional)

**For Frontend (Vercel):**
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `FRONTEND_URL` in Render backend

**For Backend (Render):**
1. Go to Service Settings → Custom Domains
2. Add your custom domain
3. Update DNS records
4. Update `VITE_API_URL` in Vercel frontend

### Monitoring

**Render:**
- Check logs: Dashboard → Your Service → Logs
- Monitor performance: Dashboard → Metrics

**Vercel:**
- Check deployments: Project → Deployments
- Monitor analytics: Project → Analytics

### Environment Variables Cheat Sheet

**Backend (Render):**
```env
NODE_ENV=production
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_long_secret_key
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_OAUTH_CALLBACK_URL=https://your-backend.onrender.com/auth/github/callback
FRONTEND_URL=https://your-frontend.vercel.app
PORT=4000
VERCEL_API_TOKEN=your_vercel_token (optional)
```

**Frontend (Vercel):**
```env
VITE_API_URL=https://your-backend.onrender.com
```

---

## 🚀 **Quick Deployment Commands**

### Update and Redeploy

**Backend (Render):**
```bash
git add .
git commit -m "Update backend"
git push origin main
# Render auto-deploys on push
```

**Frontend (Vercel):**
```bash
git add .
git commit -m "Update frontend"
git push origin main
# Vercel auto-deploys on push
```

Or use Vercel CLI:
```bash
cd frontend
vercel --prod
```

---

## 📊 **Costs**

**Free Tier (Good for testing):**
- MongoDB Atlas: Free (512MB)
- Render: Free (spins down after inactivity)
- Vercel: Free (100GB bandwidth)
- **Total: $0/month**

**Production Tier (Recommended):**
- MongoDB Atlas: Free or $9/month (shared cluster)
- Render: $7/month (always-on, 512MB RAM)
- Vercel: Free (100GB bandwidth sufficient)
- **Total: $7-16/month**

---

## ✅ **Deployment Checklist**

- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] IP whitelist configured (0.0.0.0/0)
- [ ] Connection string saved
- [ ] Code pushed to GitHub
- [ ] Backend deployed to Render
- [ ] Backend environment variables set
- [ ] Backend health check passes
- [ ] Frontend deployed to Vercel
- [ ] Frontend environment variable set
- [ ] FRONTEND_URL updated in Render
- [ ] GitHub OAuth callback URL updated
- [ ] Tested email/password auth
- [ ] Tested GitHub OAuth
- [ ] Tested all pages
- [ ] Dark mode works
- [ ] Mobile responsive works

---

## 🎉 **Congratulations!**

Your Syncly app is now deployed and live!

**Your URLs:**
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com`

Share it with the world! 🌍

---

## 📞 **Need Help?**

If you encounter any issues:

1. Check Render logs for backend errors
2. Check Vercel deployment logs for frontend errors
3. Check browser console for client-side errors
4. Verify all environment variables are correct
5. Make sure GitHub OAuth callback URLs match exactly

**Common fixes:**
- Redeploy after changing environment variables
- Clear browser cache
- Check MongoDB Atlas connection
- Verify CORS settings (already configured)

