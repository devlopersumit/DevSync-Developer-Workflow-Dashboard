# User Management Guide

This guide shows you exactly where user details are stored and how to view them in your Syncly application.

## 📊 **Where User Data is Stored**

### **Database: MongoDB**
- **Database Name**: `syncly`
- **Collection**: `users`
- **Connection**: Set in your `MONGO_URI` environment variable

### **User Data Structure**
```javascript
{
  _id: ObjectId("..."),
  username: "john_doe",
  displayName: "John Doe",
  email: "john@example.com",
  password: "hashed_password", // Hidden by default
  avatar: "https://...",
  githubId: "12345", // If signed up with GitHub
  accessToken: "github_token", // If GitHub OAuth
  refreshToken: "refresh_token",
  isActive: true,
  lastLogin: Date,
  preferences: {
    darkMode: false,
    notifications: true
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🔍 **How to View User Details**

### **Method 1: Admin Dashboard (Recommended)**

1. **Start your application**:
   ```bash
   # Backend
   cd backend && npm run dev
   
   # Frontend
   cd frontend && npm run dev
   ```

2. **Access Admin Panel**:
   - Go to: `http://localhost:5173/admin`
   - You'll see all registered users with their details
   - Features:
     - View all users
     - See user statistics
     - Toggle password visibility
     - Filter by authentication method

### **Method 2: MongoDB Compass (Database GUI)**

1. **Download MongoDB Compass**: https://www.mongodb.com/products/compass

2. **Connect to your database**:
   - **Local MongoDB**: `mongodb://localhost:27017/syncly`
   - **MongoDB Atlas**: Your connection string from Atlas

3. **Navigate to users collection**:
   - Database: `syncly`
   - Collection: `users`
   - View all user documents

### **Method 3: MongoDB Shell**

```bash
# Connect to MongoDB
mongosh

# Use the database
use syncly

# View all users
db.users.find().pretty()

# View specific user by email
db.users.findOne({email: "user@example.com"})

# View users with GitHub authentication
db.users.find({githubId: {$exists: true}}).pretty()

# Count total users
db.users.countDocuments()

# View recent users
db.users.find().sort({createdAt: -1}).limit(5).pretty()
```

### **Method 4: API Endpoints**

#### **Get All Users (Admin)**
```bash
# Get all users (requires authentication)
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:4000/auth/admin/users
```

#### **Get Current User**
```bash
# Get current user details
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:4000/auth/me
```

#### **Get User Stats**
```bash
# Get user statistics
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:4000/auth/stats
```

## 🛠️ **Testing User Registration**

### **1. Test Email/Password Signup**
```bash
curl -X POST http://localhost:4000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### **2. Test Login**
```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### **3. Test GitHub OAuth**
- Go to: `http://localhost:4000/auth/github`
- Complete GitHub OAuth flow
- User will be created/updated in database

## 📈 **User Statistics Available**

### **In Admin Dashboard**:
- Total Users
- GitHub OAuth Users
- Email/Password Users
- Active Users
- User Registration Timeline

### **In Database**:
- User creation dates
- Last login times
- Authentication methods
- User preferences
- Account status

## 🔐 **Security Notes**

### **Password Storage**:
- Passwords are hashed using bcrypt
- Original passwords are never stored
- Password field is hidden by default in queries

### **GitHub Tokens**:
- GitHub access tokens are stored for API calls
- Tokens are used to fetch user repositories
- Tokens are refreshed when needed

### **JWT Tokens**:
- JWT tokens are used for authentication
- Tokens expire after 7 days (configurable)
- Tokens contain user ID and basic info

## 🚀 **Quick Start to View Users**

1. **Start the application**:
   ```bash
   cd backend && npm run dev
   cd frontend && npm run dev
   ```

2. **Register a test user**:
   - Go to `http://localhost:5173/signup`
   - Create an account

3. **View users**:
   - Go to `http://localhost:5173/admin`
   - See all registered users

4. **Or check database directly**:
   ```bash
   mongosh
   use syncly
   db.users.find().pretty()
   ```

## 📝 **User Data Fields Explained**

| Field | Description | Example |
|-------|-------------|---------|
| `_id` | Unique user ID | `ObjectId("...")` |
| `username` | Unique username | `"john_doe"` |
| `displayName` | User's display name | `"John Doe"` |
| `email` | User's email address | `"john@example.com"` |
| `password` | Hashed password | `"$2a$12$..."` |
| `githubId` | GitHub user ID (if OAuth) | `"12345"` |
| `accessToken` | GitHub access token | `"ghp_..."` |
| `isActive` | Account status | `true/false` |
| `lastLogin` | Last login timestamp | `Date` |
| `preferences` | User preferences | `{darkMode: false}` |
| `createdAt` | Account creation date | `Date` |
| `updatedAt` | Last update date | `Date` |

## 🎯 **Next Steps**

1. **View Users**: Use the admin dashboard at `/admin`
2. **Monitor Registration**: Check the database for new users
3. **Test Authentication**: Try both email/password and GitHub OAuth
4. **User Management**: Implement additional admin features as needed

---

**Your user data is now fully accessible and manageable!** 🎉
