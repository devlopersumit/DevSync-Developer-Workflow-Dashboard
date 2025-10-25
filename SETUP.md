# Syncly Setup Guide

This guide will help you set up Syncly, a unified developer dashboard that connects GitHub repositories, commits, pull requests, and Vercel deployments.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- GitHub account
- Vercel account (optional)

## Quick Start

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Setup

#### Backend Environment (.env)

Create `backend/.env` file:

```env
# Database
MONGO_URI=mongodb://localhost:27017/syncly

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# GitHub OAuth (Create app at https://github.com/settings/applications/new)
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here
GITHUB_OAUTH_CALLBACK_URL=http://localhost:4000/auth/github/callback

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Environment
NODE_ENV=development
PORT=4000

# Vercel API (Optional)
VERCEL_API_TOKEN=your_vercel_api_token_here
VERCEL_TEAM_ID=your_vercel_team_id_here
```

#### Frontend Environment (.env)

Create `frontend/.env` file:

```env
# Backend API URL
VITE_API_URL=http://localhost:4000

# GitHub OAuth (Optional - for direct frontend OAuth)
VITE_GITHUB_CLIENT_ID=your_github_client_id_here

# Environment
VITE_NODE_ENV=development
```

### 3. GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/applications/new)
2. Create a new OAuth App with these settings:
   - **Application name**: Syncly
   - **Homepage URL**: `http://localhost:5173`
   - **Authorization callback URL**: `http://localhost:4000/auth/github/callback`
3. Copy the Client ID and Client Secret to your backend `.env` file

### 4. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Install MongoDB locally
# macOS with Homebrew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Or start manually
mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGO_URI` in your backend `.env` file

### 5. Vercel Integration (Optional)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Go to Settings > Tokens
3. Create a new token
4. Add it to your backend `.env` file as `VERCEL_API_TOKEN`

### 6. Start the Application

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### 7. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000
- Health Check: http://localhost:4000/health

## Features

### ✅ Implemented Features

1. **Authentication**
   - GitHub OAuth integration
   - JWT token-based authentication
   - Secure session management

2. **Dashboard**
   - Repository overview with statistics
   - Recent repositories display
   - Quick actions and navigation

3. **Repository Management**
   - View all GitHub repositories
   - Repository details and metadata
   - Language detection and statistics

4. **Commit Tracking**
   - Recent commits display
   - Commit details and author information
   - Real-time commit history

5. **Pull Request Management**
   - Open/closed pull requests
   - PR status and metadata
   - Direct links to GitHub

6. **Deployment Status**
   - Vercel deployment tracking
   - Build status monitoring
   - Deployment history

### 🔧 Configuration Options

#### GitHub Integration
- Repository access (public/private)
- Commit history tracking
- Pull request monitoring
- Issue tracking

#### Vercel Integration
- Project deployment status
- Build logs and history
- Environment management
- Team collaboration

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network access for Atlas

2. **GitHub OAuth Error**
   - Verify callback URL matches exactly
   - Check Client ID and Secret
   - Ensure OAuth app is not suspended

3. **Vercel API Error**
   - Verify API token is valid
   - Check token permissions
   - Ensure team ID is correct

4. **Frontend-Backend Connection**
   - Check CORS settings
   - Verify API URL in frontend `.env`
   - Ensure both servers are running

### Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload during development
2. **Logs**: Check backend logs in `backend/logs/` directory
3. **Database**: Use MongoDB Compass for database management
4. **API Testing**: Use tools like Postman or curl to test API endpoints

## Production Deployment

### Backend Deployment
- Use platforms like Heroku, Railway, or DigitalOcean
- Set up MongoDB Atlas for production database
- Configure environment variables
- Set up SSL certificates

### Frontend Deployment
- Deploy to Vercel, Netlify, or similar platforms
- Update API URLs for production
- Configure build settings
- Set up custom domains

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review the logs for error messages
3. Ensure all environment variables are set correctly
4. Verify all dependencies are installed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy coding! 🚀**
