const GitHubClient = require('../lib/githubClient');
const User = require('../models/User');
const { AppError, catchAsync } = require('../utils/errorHandler');
const logger = require('../utils/logger');

/**
 * Get user's GitHub repositories
 */
const getUserRepositories = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const { page = 1, perPage = 30 } = req.query;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  const repositories = await githubClient.getUserRepos(parseInt(page), parseInt(perPage));

  logger.info(`Fetched ${repositories.length} repositories for user: ${user.username}`);

  res.json({
    status: 'success',
    data: {
      repositories,
      pagination: {
        page: parseInt(page),
        perPage: parseInt(perPage),
        total: repositories.length
      }
    }
  });
});

/**
 * Get user's GitHub statistics (real-time data)
 */
const getUserStats = catchAsync(async (req, res) => {
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  
  // Fetch real-time statistics with error handling
  const [repositories, totalCommits] = await Promise.all([
    githubClient.getUserRepos(1, 100).catch(err => {
      logger.warn('Failed to fetch repositories:', err.message);
      return [];
    }),
    githubClient.getUserTotalCommits().catch(err => {
      logger.warn('Failed to fetch total commits:', err.message);
      return 0;
    })
  ]);

  // Calculate real statistics with fallbacks
  const totalRepos = repositories?.length || 0;
  const openIssues = repositories?.reduce((sum, repo) => sum + (repo.open_issues_count || 0), 0) || 0;
  const totalStars = repositories?.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0) || 0;
  const totalForks = repositories?.reduce((sum, repo) => sum + (repo.forks_count || 0), 0) || 0;

  logger.info(`Fetched real stats for user: ${user.username} - Repos: ${totalRepos}, Commits: ${totalCommits}, Stars: ${totalStars}`);

  res.json({
    status: 'success',
    data: {
      totalRepos,
      totalCommits,
      openIssues,
      totalStars,
      totalForks,
      lastUpdated: new Date().toISOString()
    }
  });
});

/**
 * Get specific repository details
 */
const getRepository = catchAsync(async (req, res) => {
  const { owner, repo } = req.params;
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  const repository = await githubClient.getRepo(owner, repo);

  logger.info(`Fetched repository: ${owner}/${repo} for user: ${user.username}`);

  res.json({
    status: 'success',
    data: {
      repository
    }
  });
});

/**
 * Get repository commits
 */
const getRepositoryCommits = catchAsync(async (req, res) => {
  const { owner, repo } = req.params;
  const { page = 1, perPage = 30 } = req.query;
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  const commits = await githubClient.getRepoCommits(owner, repo, parseInt(page), parseInt(perPage));

  logger.info(`Fetched ${commits.length} commits for ${owner}/${repo}`);

  res.json({
    status: 'success',
    data: {
      commits,
      pagination: {
        page: parseInt(page),
        perPage: parseInt(perPage),
        total: commits.length
      }
    }
  });
});

/**
 * Get repository pull requests
 */
const getRepositoryPullRequests = catchAsync(async (req, res) => {
  const { owner, repo } = req.params;
  const { state = 'all', page = 1, perPage = 30 } = req.query;
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  const pullRequests = await githubClient.getRepoPullRequests(owner, repo, state, parseInt(page), parseInt(perPage));

  logger.info(`Fetched ${pullRequests.length} PRs for ${owner}/${repo}`);

  res.json({
    status: 'success',
    data: {
      pullRequests,
      pagination: {
        page: parseInt(page),
        perPage: parseInt(perPage),
        total: pullRequests.length
      }
    }
  });
});

/**
 * Get repository branches
 */
const getRepositoryBranches = catchAsync(async (req, res) => {
  const { owner, repo } = req.params;
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  const branches = await githubClient.getRepoBranches(owner, repo);

  logger.info(`Fetched ${branches.length} branches for ${owner}/${repo}`);

  res.json({
    status: 'success',
    data: {
      branches
    }
  });
});

/**
 * Get repository languages
 */
const getRepositoryLanguages = catchAsync(async (req, res) => {
  const { owner, repo } = req.params;
  const userId = req.user._id;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  const languages = await githubClient.getRepoLanguages(owner, repo);

  logger.info(`Fetched languages for ${owner}/${repo}`);

  res.json({
    status: 'success',
    data: {
      languages
    }
  });
});

/**
 * Get user's GitHub activity summary
 */
const getUserActivity = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const { days = 30 } = req.query;

  const user = await User.findById(userId);
  if (!user || !user.accessToken) {
    throw new AppError('GitHub access token not found', 401);
  }

  const githubClient = new GitHubClient(user.accessToken);
  
  // Get repositories and basic stats
  const repositories = await githubClient.getUserRepos(1, 100);
  
  // Calculate basic statistics
  const stats = {
    totalRepositories: repositories.length,
    publicRepos: repositories.filter(repo => !repo.private).length,
    privateRepos: repositories.filter(repo => repo.private).length,
    totalStars: repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    totalForks: repositories.reduce((sum, repo) => sum + repo.forks_count, 0),
    languages: {}
  };

  // Count languages
  repositories.forEach(repo => {
    if (repo.language) {
      stats.languages[repo.language] = (stats.languages[repo.language] || 0) + 1;
    }
  });

  logger.info(`Generated activity summary for user: ${user.username}`);

  res.json({
    status: 'success',
    data: {
      stats,
      repositories: repositories.slice(0, 10) // Return top 10 most recent repos
    }
  });
});

module.exports = {
  getUserRepositories,
  getUserStats,
  getRepository,
  getRepositoryCommits,
  getRepositoryPullRequests,
  getRepositoryBranches,
  getRepositoryLanguages,
  getUserActivity
};