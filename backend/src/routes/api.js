const express = require('express');
const { authenticateToken } = require('../middleware/authMiddleware');
const githubController = require('../controllers/githubController');
const vercelController = require('../controllers/vercelController');
const { validatePagination, validateRepository } = require('../utils/validators');

const router = express.Router();

// GitHub routes
router.get('/github/repos', 
  authenticateToken, 
  validatePagination, 
  githubController.getUserRepositories
);

router.get('/github/repos/:owner/:repo', 
  authenticateToken, 
  validateRepository, 
  githubController.getRepository
);

router.get('/github/repos/:owner/:repo/commits', 
  authenticateToken, 
  validateRepository, 
  validatePagination, 
  githubController.getRepositoryCommits
);

router.get('/github/repos/:owner/:repo/pulls', 
  authenticateToken, 
  validateRepository, 
  validatePagination, 
  githubController.getRepositoryPullRequests
);

router.get('/github/repos/:owner/:repo/branches', 
  authenticateToken, 
  validateRepository, 
  githubController.getRepositoryBranches
);

router.get('/github/repos/:owner/:repo/languages', 
  authenticateToken, 
  validateRepository, 
  githubController.getRepositoryLanguages
);

router.get('/github/activity', 
  authenticateToken, 
  githubController.getUserActivity
);

router.get('/github/stats', 
  authenticateToken, 
  githubController.getUserStats
);

// Vercel routes
router.get('/vercel/projects', 
  authenticateToken, 
  vercelController.getVercelProjects
);

router.get('/vercel/projects/:projectId', 
  authenticateToken, 
  vercelController.getVercelProject
);

router.get('/vercel/projects/:projectId/deployments', 
  authenticateToken, 
  validatePagination, 
  vercelController.getProjectDeployments
);

router.get('/vercel/deployments/:deploymentId', 
  authenticateToken, 
  vercelController.getDeployment
);

router.get('/vercel/status', 
  authenticateToken, 
  vercelController.getDeploymentStatus
);

module.exports = router;