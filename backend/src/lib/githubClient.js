const axios = require('axios');

class GitHubClient {
  constructor(accessToken) {
    this.client = axios.create({
      baseURL: 'https://api.github.com',
      headers: {
        'Authorization': `token ${accessToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'DevSync-Dashboard'
      }
    });
  }

  // Get user's repositories
  async getUserRepos(page = 1, perPage = 30) {
    try {
      const response = await this.client.get('/user/repos', {
        params: {
          page,
          per_page: perPage,
          sort: 'updated',
          direction: 'desc'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching user repos:', error.response?.data || error.message);
      throw error;
    }
  }

  // Get repository details
  async getRepo(owner, repo) {
    try {
      const response = await this.client.get(`/repos/${owner}/${repo}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching repo ${owner}/${repo}:`, error.response?.data || error.message);
      throw error;
    }
  }

  // Get repository commits
  async getRepoCommits(owner, repo, page = 1, perPage = 30) {
    try {
      const response = await this.client.get(`/repos/${owner}/${repo}/commits`, {
        params: {
          page,
          per_page: perPage
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching commits for ${owner}/${repo}:`, error.response?.data || error.message);
      throw error;
    }
  }

  // Get repository pull requests
  async getRepoPullRequests(owner, repo, state = 'open', page = 1, perPage = 30) {
    try {
      const response = await this.client.get(`/repos/${owner}/${repo}/pulls`, {
        params: {
          state,
          page,
          per_page: perPage
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching PRs for ${owner}/${repo}:`, error.response?.data || error.message);
      throw error;
    }
  }

  // Get user information
  async getUser() {
    try {
      const response = await this.client.get('/user');
      return response.data;
    } catch (error) {
      console.error('Error fetching user info:', error.response?.data || error.message);
      throw error;
    }
  }

  // Get repository branches
  async getRepoBranches(owner, repo) {
    try {
      const response = await this.client.get(`/repos/${owner}/${repo}/branches`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching branches for ${owner}/${repo}:`, error.response?.data || error.message);
      throw error;
    }
  }

  // Get repository languages
  async getRepoLanguages(owner, repo) {
    try {
      const response = await this.client.get(`/repos/${owner}/${repo}/languages`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching languages for ${owner}/${repo}:`, error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = GitHubClient;
