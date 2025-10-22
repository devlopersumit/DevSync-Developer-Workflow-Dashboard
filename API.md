# DevSync API Documentation

Complete API documentation for the DevSync backend services.

## Base URL

```
Development: http://localhost:4000
Production: https://your-backend-domain.onrender.com
```

## Authentication

DevSync uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```http
Authorization: Bearer <your-jwt-token>
```

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "data": {
    // Response data
  },
  "message": "Success message"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error type",
  "message": "Error description",
  "status": 400
}
```

## Endpoints

### Health Check

#### GET /health
Check server health status.

**Response:**
```json
{
  "status": "OK",
  "message": "DevSync Backend is running",
  "timestamp": "2024-10-22T10:30:00.000Z",
  "version": "1.0.0"
}
```

### Authentication

#### GET /auth/github
Initiate GitHub OAuth flow.

**Response:** Redirects to GitHub OAuth page.

#### GET /auth/github/callback
GitHub OAuth callback endpoint.

**Response:** Redirects to frontend with JWT token.

#### POST /auth/logout
Logout current user.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### User Management

#### GET /api/user
Get current user information.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123456",
    "username": "johndoe",
    "displayName": "John Doe",
    "email": "john@example.com",
    "avatar": "https://avatars.githubusercontent.com/u/123456",
    "githubId": "123456",
    "createdAt": "2024-10-22T10:30:00.000Z",
    "updatedAt": "2024-10-22T10:30:00.000Z"
  }
}
```

#### PUT /api/user
Update user information.

**Headers:**
```http
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Body:**
```json
{
  "displayName": "John Smith",
  "email": "johnsmith@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123456",
    "username": "johndoe",
    "displayName": "John Smith",
    "email": "johnsmith@example.com",
    "avatar": "https://avatars.githubusercontent.com/u/123456",
    "updatedAt": "2024-10-22T10:30:00.000Z"
  }
}
```

### Repository Management

#### GET /api/repos
Get user's repositories.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `sort` (optional): Sort order (default: "updated")
- `order` (optional): Sort direction (default: "desc")

**Response:**
```json
{
  "success": true,
  "data": {
    "repos": [
      {
        "id": "123456",
        "name": "my-project",
        "fullName": "johndoe/my-project",
        "description": "My awesome project",
        "private": false,
        "htmlUrl": "https://github.com/johndoe/my-project",
        "cloneUrl": "https://github.com/johndoe/my-project.git",
        "defaultBranch": "main",
        "language": "JavaScript",
        "stars": 42,
        "forks": 8,
        "watchers": 12,
        "size": 1024,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-10-22T10:30:00.000Z",
        "pushedAt": "2024-10-22T10:30:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  }
}
```

#### GET /api/repos/:owner/:repo
Get specific repository details.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123456",
    "name": "my-project",
    "fullName": "johndoe/my-project",
    "description": "My awesome project",
    "private": false,
    "htmlUrl": "https://github.com/johndoe/my-project",
    "cloneUrl": "https://github.com/johndoe/my-project.git",
    "defaultBranch": "main",
    "language": "JavaScript",
    "stars": 42,
    "forks": 8,
    "watchers": 12,
    "size": 1024,
    "topics": ["javascript", "react", "nodejs"],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-10-22T10:30:00.000Z",
    "pushedAt": "2024-10-22T10:30:00.000Z"
  }
}
```

### Commit Management

#### GET /api/repos/:owner/:repo/commits
Get repository commits.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `branch` (optional): Branch name (default: "main")
- `since` (optional): Start date (ISO 8601)
- `until` (optional): End date (ISO 8601)

**Response:**
```json
{
  "success": true,
  "data": {
    "commits": [
      {
        "sha": "abc123def456",
        "message": "Add new feature",
        "author": {
          "name": "John Doe",
          "email": "john@example.com",
          "date": "2024-10-22T10:30:00.000Z"
        },
        "committer": {
          "name": "John Doe",
          "email": "john@example.com",
          "date": "2024-10-22T10:30:00.000Z"
        },
        "htmlUrl": "https://github.com/johndoe/my-project/commit/abc123def456",
        "stats": {
          "additions": 15,
          "deletions": 3,
          "total": 18
        },
        "files": [
          {
            "filename": "src/components/Button.jsx",
            "status": "added",
            "additions": 15,
            "deletions": 0,
            "changes": 15
          }
        ]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

### Pull Request Management

#### GET /api/repos/:owner/:repo/pulls
Get repository pull requests.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `state` (optional): PR state (open, closed, all)
- `sort` (optional): Sort order (created, updated, popularity)
- `order` (optional): Sort direction (asc, desc)

**Response:**
```json
{
  "success": true,
  "data": {
    "pulls": [
      {
        "id": 123,
        "number": 42,
        "title": "Add new feature",
        "body": "This PR adds a new feature to the project.",
        "state": "open",
        "htmlUrl": "https://github.com/johndoe/my-project/pull/42",
        "author": {
          "login": "johndoe",
          "avatar": "https://avatars.githubusercontent.com/u/123456",
          "htmlUrl": "https://github.com/johndoe"
        },
        "assignees": [
          {
            "login": "janedoe",
            "avatar": "https://avatars.githubusercontent.com/u/789012",
            "htmlUrl": "https://github.com/janedoe"
          }
        ],
        "labels": [
          {
            "name": "enhancement",
            "color": "a2eeef"
          }
        ],
        "createdAt": "2024-10-22T10:30:00.000Z",
        "updatedAt": "2024-10-22T10:30:00.000Z",
        "mergedAt": null,
        "closedAt": null
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  }
}
```

### Deployment Management

#### GET /api/deployments
Get deployment statuses.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `status` (optional): Deployment status (ready, building, error)
- `project` (optional): Project name filter

**Response:**
```json
{
  "success": true,
  "data": {
    "deployments": [
      {
        "id": "deploy_123",
        "project": "my-project",
        "url": "https://my-project.vercel.app",
        "status": "ready",
        "state": "READY",
        "createdAt": "2024-10-22T10:30:00.000Z",
        "updatedAt": "2024-10-22T10:30:00.000Z",
        "buildTime": 45,
        "region": "iad1",
        "framework": "nextjs",
        "git": {
          "commit": "abc123def456",
          "message": "Add new feature",
          "author": "John Doe"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 15,
      "pages": 2
    }
  }
}
```

## Error Codes

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

### Error Types
- `VALIDATION_ERROR` - Input validation failed
- `AUTHENTICATION_ERROR` - Authentication failed
- `AUTHORIZATION_ERROR` - Authorization failed
- `NOT_FOUND` - Resource not found
- `RATE_LIMIT_EXCEEDED` - Rate limit exceeded
- `INTERNAL_ERROR` - Internal server error

## Rate Limiting

API requests are rate limited to prevent abuse:

- **Authenticated users**: 1000 requests per hour
- **Unauthenticated users**: 100 requests per hour
- **Burst limit**: 50 requests per minute

Rate limit headers are included in responses:
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
```

## Pagination

List endpoints support pagination:

- `page`: Page number (starts from 1)
- `limit`: Items per page (max 100)
- `total`: Total number of items
- `pages`: Total number of pages

## Filtering and Sorting

Many endpoints support filtering and sorting:

### Filtering
- Use query parameters to filter results
- Multiple filters can be combined
- Filter values are case-sensitive

### Sorting
- `sort`: Field to sort by
- `order`: Sort direction (asc, desc)
- Default sorting varies by endpoint

## Webhooks

DevSync supports webhooks for real-time updates:

### Webhook Events
- `repository.created` - New repository
- `repository.updated` - Repository updated
- `commit.pushed` - New commit
- `pull_request.opened` - New pull request
- `pull_request.merged` - Pull request merged
- `deployment.ready` - Deployment ready
- `deployment.error` - Deployment failed

### Webhook Payload
```json
{
  "event": "commit.pushed",
  "timestamp": "2024-10-22T10:30:00.000Z",
  "data": {
    "repository": {
      "id": "123456",
      "name": "my-project",
      "fullName": "johndoe/my-project"
    },
    "commit": {
      "sha": "abc123def456",
      "message": "Add new feature",
      "author": "John Doe"
    }
  }
}
```

## SDK and Libraries

### JavaScript/Node.js
```bash
npm install devsync-api
```

```javascript
import DevSync from 'devsync-api';

const client = new DevSync({
  apiUrl: 'https://api.devsync.com',
  token: 'your-jwt-token'
});

// Get repositories
const repos = await client.repos.list();
```

### Python
```bash
pip install devsync-api
```

```python
from devsync import DevSync

client = DevSync(
    api_url='https://api.devsync.com',
    token='your-jwt-token'
)

# Get repositories
repos = client.repos.list()
```

## Examples

### Get User Repositories
```bash
curl -H "Authorization: Bearer <token>" \
     "https://api.devsync.com/api/repos"
```

### Get Repository Commits
```bash
curl -H "Authorization: Bearer <token>" \
     "https://api.devsync.com/api/repos/johndoe/my-project/commits"
```

### Get Pull Requests
```bash
curl -H "Authorization: Bearer <token>" \
     "https://api.devsync.com/api/repos/johndoe/my-project/pulls?state=open"
```

## Support

For API support:
- **Documentation**: Check this documentation
- **Issues**: Create GitHub issues
- **Email**: [api@devsync.com](mailto:api@devsync.com)
- **Discord**: Join our Discord community

---

**DevSync API Team** 🚀
