# DevSync Deployment Guide

Complete guide for deploying DevSync to production environments.

## 🚀 Deployment Overview

DevSync consists of two main components:
- **Frontend**: React application (deploy to Vercel)
- **Backend**: Node.js API server (deploy to Render)

## 📋 Prerequisites

### Required Accounts
- **GitHub**: For repository hosting
- **MongoDB Atlas**: For database
- **Vercel**: For frontend deployment
- **Render**: For backend deployment
- **GitHub OAuth App**: For authentication

### Required Setup
1. MongoDB Atlas cluster
2. GitHub OAuth application
3. Vercel account
4. Render account

## 🗄️ Database Setup (MongoDB Atlas)

### 1. Create MongoDB Atlas Account
- Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a new account
- Create a new cluster (free tier available)

### 2. Configure Database
```bash
# Database name: devsync
# Collections will be created automatically
```

### 3. Get Connection String
```bash
# Example connection string
mongodb+srv://username:password@cluster.mongodb.net/devsync
```

## 🔐 GitHub OAuth Setup

### 1. Create OAuth App
- Go to GitHub Settings > Developer settings > OAuth Apps
- Click "New OAuth App"
- Fill in the details:
  - **Application name**: DevSync
  - **Homepage URL**: `https://your-frontend-domain.vercel.app`
  - **Authorization callback URL**: `https://your-backend-domain.onrender.com/auth/github/callback`

### 2. Get Credentials
- Copy **Client ID**
- Generate **Client Secret**

## 🎨 Frontend Deployment (Vercel)

### 1. Connect Repository
- Go to [Vercel Dashboard](https://vercel.com/dashboard)
- Click "New Project"
- Import your GitHub repository
- Select the `frontend` folder as root directory

### 2. Configure Build Settings
```bash
# Build Command
npm run build

# Output Directory
dist

# Install Command
npm install
```

### 3. Environment Variables
Add these environment variables in Vercel:
```env
VITE_API_URL=https://your-backend-domain.onrender.com
VITE_NODE_ENV=production
```

### 4. Deploy
- Click "Deploy"
- Wait for deployment to complete
- Note the deployment URL

## ⚙️ Backend Deployment (Render)

### 1. Connect Repository
- Go to [Render Dashboard](https://dashboard.render.com)
- Click "New Web Service"
- Connect your GitHub repository
- Select the `backend` folder as root directory

### 2. Configure Service
```bash
# Build Command
npm install

# Start Command
npm start

# Environment
Node
```

### 3. Environment Variables
Add these environment variables in Render:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/devsync
JWT_SECRET=your_super_secret_jwt_key_here
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_OAUTH_CALLBACK_URL=https://your-backend-domain.onrender.com/auth/github/callback
FRONTEND_URL=https://your-frontend-domain.vercel.app
NODE_ENV=production
PORT=10000
```

### 4. Deploy
- Click "Create Web Service"
- Wait for deployment to complete
- Note the service URL

## 🔄 Update OAuth Callback URL

After both deployments are complete:

1. **Update GitHub OAuth App**
   - Go to your OAuth app settings
   - Update callback URL to your Render backend URL
   - Save changes

2. **Update Frontend Environment**
   - Go to Vercel dashboard
   - Update `VITE_API_URL` to your Render backend URL
   - Redeploy frontend

## 🧪 Testing Deployment

### 1. Test Frontend
- Visit your Vercel URL
- Check if the landing page loads
- Test dark/light mode toggle

### 2. Test Backend
- Visit `https://your-backend-domain.onrender.com/health`
- Should return health status

### 3. Test Authentication
- Click "Sign in with GitHub"
- Complete OAuth flow
- Check if redirected to dashboard

## 🔧 Production Optimizations

### Frontend Optimizations
- Enable Vercel Analytics
- Configure custom domain
- Set up CDN caching
- Optimize images

### Backend Optimizations
- Enable Render auto-deploy
- Set up monitoring
- Configure logging
- Set up backups

## 📊 Monitoring and Analytics

### Vercel Analytics
- Enable Vercel Analytics
- Monitor performance metrics
- Track user interactions

### Render Monitoring
- Monitor server health
- Set up alerts
- Track error rates

## 🔒 Security Considerations

### Environment Variables
- Never commit `.env` files
- Use strong JWT secrets
- Rotate secrets regularly

### CORS Configuration
- Configure allowed origins
- Use HTTPS in production
- Validate requests

### Database Security
- Use MongoDB Atlas security features
- Enable IP whitelisting
- Set up database backups

## 🚨 Troubleshooting

### Common Issues

#### Frontend Issues
- **Build failures**: Check Node.js version
- **Environment variables**: Verify VITE_ prefix
- **API calls failing**: Check CORS configuration

#### Backend Issues
- **Database connection**: Verify MongoDB URI
- **OAuth failures**: Check callback URLs
- **CORS errors**: Verify FRONTEND_URL

### Debug Steps
1. Check deployment logs
2. Verify environment variables
3. Test API endpoints
4. Check browser console
5. Verify database connection

## 📈 Scaling Considerations

### Frontend Scaling
- Vercel automatically scales
- Use CDN for static assets
- Implement caching strategies

### Backend Scaling
- Upgrade Render plan for more resources
- Implement database indexing
- Add caching layers

## 🔄 CI/CD Pipeline

### Automatic Deployments
- **Frontend**: Auto-deploy on push to main
- **Backend**: Auto-deploy on push to main
- **Staging**: Use preview deployments

### Manual Deployments
- Use Vercel CLI for frontend
- Use Render CLI for backend
- Test locally before deploying

## 📞 Support

### Deployment Issues
- Check Vercel documentation
- Check Render documentation
- Review GitHub OAuth setup
- Verify environment variables

### Performance Issues
- Enable Vercel Analytics
- Monitor Render metrics
- Optimize database queries
- Implement caching

---

**Happy Deploying! 🚀**
