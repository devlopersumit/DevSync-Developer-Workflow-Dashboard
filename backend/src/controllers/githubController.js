const GitHubClient = require('../lib/githubClient');
const Repo = require('../models/Repo');

// Get user's repositories
const getUserRepos = async (req, res) => {
  try {
    const { page = 1, perPage = 30 } = req.query;
    const user = req.user;
    
    const githubClient = new GitHubClient(user.accessToken);
    const repos = await githubClient.getUserRepos(parseInt(page), parseInt(perPage));
    
    // Store repos in database for caching
    for (const repo of repos) {
      await Repo.findOneAndUpdate(
        { githubId: repo.id },
        {
          githubId: repo.id,
          name: repo.name,
          fullName: repo.full_name,
          owner: repo.owner.login,
          description: repo.description,
          private: repo.private,
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          openIssues: repo.open_issues_count,
          defaultBranch: repo.default_branch,
          lastUpdated: repo.updated_at,
          url: repo.html_url,
          cloneUrl: repo.clone_url,
          user: user._id
        },
        { upsert: true, new: true }
      );
    }
    
    res.json({
      repos,
      pagination: {
        page: parseInt(page),
        perPage: parseInt(perPage),
        total: repos.length
      }
    });
  } catch (error) {
    console.error('Get user repos error:', error);
    res.status(500).json({ error: 'Failed to fetch repositories' });
  }
};

// Get repository details
const getRepoDetails = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const user = req.user;
    
    const githubClient = new GitHubClient(user.accessToken);
    const repoData = await githubClient.getRepo(owner, repo);
    
    res.json(repoData);
  } catch (error) {
    console.error(`Get repo details error for ${owner}/${repo}:`, error);
    res.status(500).json({ error: 'Failed to fetch repository details' });
  }
};

// Get repository commits
const getRepoCommits = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const { page = 1, perPage = 30 } = req.query;
    const user = req.user;
    
    const githubClient = new GitHubClient(user.accessToken);
    const commits = await githubClient.getRepoCommits(owner, repo, parseInt(page), parseInt(perPage));
    
    res.json({
      commits,
      pagination: {
        page: parseInt(page),
        perPage: parseInt(perPage),
        total: commits.length
      }
    });
  } catch (error) {
    console.error(`Get repo commits error for ${owner}/${repo}:`, error);
    res.status(500).json({ error: 'Failed to fetch repository commits' });
  }
};

// Get repository pull requests
const getRepoPullRequests = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const { state = 'open', page = 1, perPage = 30 } = req.query;
    const user = req.user;
    
    const githubClient = new GitHubClient(user.accessToken);
    const pullRequests = await githubClient.getRepoPullRequests(owner, repo, state, parseInt(page), parseInt(perPage));
    
    res.json({
      pullRequests,
      pagination: {
        page: parseInt(page),
        perPage: parseInt(perPage),
        total: pullRequests.length
      }
    });
  } catch (error) {
    console.error(`Get repo PRs error for ${owner}/${repo}:`, error);
    res.status(500).json({ error: 'Failed to fetch pull requests' });
  }
};

// Get repository branches
const getRepoBranches = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const user = req.user;
    
    const githubClient = new GitHubClient(user.accessToken);
    const branches = await githubClient.getRepoBranches(owner, repo);
    
    res.json(branches);
  } catch (error) {
    console.error(`Get repo branches error for ${owner}/${repo}:`, error);
    res.status(500).json({ error: 'Failed to fetch repository branches' });
  }
};

// Get repository languages
const getRepoLanguages = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const user = req.user;
    
    const githubClient = new GitHubClient(user.accessToken);
    const languages = await githubClient.getRepoLanguages(owner, repo);
    
    res.json(languages);
  } catch (error) {
    console.error(`Get repo languages error for ${owner}/${repo}:`, error);
    res.status(500).json({ error: 'Failed to fetch repository languages' });
  }
};

module.exports = {
  getUserRepos,
  getRepoDetails,
  getRepoCommits,
  getRepoPullRequests,
  getRepoBranches,
  getRepoLanguages
};
