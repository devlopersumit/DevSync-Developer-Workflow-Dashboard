const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  getUserRepos,
  getRepoDetails,
  getRepoCommits,
  getRepoPullRequests,
  getRepoBranches,
  getRepoLanguages
} = require('../controllers/githubController');
const {
  getDeployments,
  getDeploymentStatus,
  getDeploymentDetails,
  getDeploymentLogs,
  getProjects
} = require('../controllers/vercelController');

const router = express.Router();

// All API routes require authentication
router.use(authMiddleware);

// GitHub routes
router.get('/repos', getUserRepos);
router.get('/repos/:owner/:repo', getRepoDetails);
router.get('/repos/:owner/:repo/commits', getRepoCommits);
router.get('/repos/:owner/:repo/pulls', getRepoPullRequests);
router.get('/repos/:owner/:repo/branches', getRepoBranches);
router.get('/repos/:owner/:repo/languages', getRepoLanguages);

// Vercel routes
router.get('/deployments', getDeployments);
router.get('/deployments/:deploymentId', getDeploymentDetails);
router.get('/deployments/:deploymentId/logs', getDeploymentLogs);
router.get('/projects', getProjects);
router.get('/repos/:owner/:repo/deployment-status', getDeploymentStatus);

module.exports = router;
