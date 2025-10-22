# DevSync Backend

Express.js backend server for the DevSync Developer Workflow Dashboard.

## 🚀 Features

- **GitHub OAuth Integration**: Secure authentication with GitHub
- **JWT Authentication**: Token-based authentication system
- **MongoDB Integration**: User and repository data storage
- **RESTful API**: Clean API endpoints for frontend consumption
- **CORS Support**: Cross-origin resource sharing configuration
- **Error Handling**: Comprehensive error handling middleware

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Passport.js** - Authentication middleware
- **JWT** - JSON Web Tokens
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
backend/
├── src/
│   ├── controllers/     # Route controllers
│   │   ├── authController.js
│   │   ├── githubController.js
│   │   └── vercelController.js
│   ├── models/          # MongoDB schemas
│   │   ├── User.js
│   │   ├── Repo.js
│   │   └── Alert.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   └── api.js
│   ├── middleware/      # Custom middleware
│   │   └── authMiddleware.js
│   ├── lib/            # Utility libraries
│   │   ├── githubClient.js
│   │   └── vercelClient.js
│   └── index.js        # Main server file
├── package.json
├── .env
└── env-template
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- GitHub OAuth app

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp env-template .env
   # Edit .env with your credentials
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

```env
# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/devsync

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_OAUTH_CALLBACK_URL=http://localhost:4000/auth/github/callback

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Environment
NODE_ENV=development
PORT=4000
```

## 📡 API Endpoints

### Authentication
- `GET /auth/github` - Initiate GitHub OAuth
- `GET /auth/github/callback` - GitHub OAuth callback
- `POST /auth/logout` - Logout user

### API Routes
- `GET /api/user` - Get current user
- `GET /api/repos` - Get user repositories
- `GET /api/repos/:owner/:repo` - Get repository details
- `GET /api/repos/:owner/:repo/commits` - Get repository commits
- `GET /api/repos/:owner/:repo/pulls` - Get pull requests
- `GET /api/deployments` - Get deployment statuses

### Health Check
- `GET /health` - Server health status

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use production MongoDB URI
- Configure production GitHub OAuth app
- Set secure JWT secret

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **CORS Configuration**: Controlled cross-origin requests
- **Environment Variables**: Sensitive data in environment variables
- **Input Validation**: Request data validation
- **Error Handling**: Secure error responses

## 📝 API Documentation

### Authentication Flow

1. **User clicks "Sign in with GitHub"**
2. **Redirect to `/auth/github`**
3. **GitHub OAuth flow**
4. **Callback to `/auth/github/callback`**
5. **Create/update user in database**
6. **Generate JWT token**
7. **Redirect to frontend with token**

### Error Responses

```json
{
  "error": "Error type",
  "message": "Human-readable error message",
  "status": 400
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For backend-specific issues:
- Create an issue on GitHub
- Check the API documentation
- Review the error logs

---

**Built with ❤️ for developers**
