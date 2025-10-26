import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'https://syncly-backend-uh17.onrender.com'

/**
 * Configured Axios instance for API calls
 * Includes authentication, error handling, and request/response interceptors
 */
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add authentication token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    console.error('Request interceptor error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error
    
    // Handle authentication errors
    if (response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
      return Promise.reject(error)
    }
    
    // Handle network errors
    if (!response) {
      console.error('Network error:', error.message)
      return Promise.reject(new Error('Network error. Please check your connection.'))
    }
    
    // Handle server errors
    if (response.status >= 500) {
      console.error('Server error:', response.data)
      return Promise.reject(new Error('Server error. Please try again later.'))
    }
    
    return Promise.reject(error)
  }
)

// API methods for the new backend
export const apiClient = {
  // Auth methods
  async signup(userData) {
    const response = await api.post('/auth/signup', userData)
    return response.data.data
  },

  async login(credentials) {
    const response = await api.post('/auth/login', credentials)
    return response.data.data
  },

  async getCurrentUser() {
    const response = await api.get('/auth/me')
    return response.data.data.user
  },

  async getUserStats() {
    const response = await api.get('/auth/stats')
    return response.data.data.stats
  },

  async updatePreferences(preferences) {
    const response = await api.put('/auth/preferences', preferences)
    return response.data.data.user
  },

  async updateProfile(profile) {
    const response = await api.put('/auth/profile', profile)
    return response.data.data.user
  },

  async refreshToken() {
    const response = await api.post('/auth/refresh')
    return response.data.data.token
  },

  async logout() {
    const response = await api.post('/auth/logout')
    return response.data
  },


  // GitHub methods
  async getRepositories(page = 1, perPage = 30) {
    const response = await api.get(`/api/github/repos?page=${page}&perPage=${perPage}`)
    return {
      repositories: response.data.data.repositories,
      pagination: response.data.data.pagination
    }
  },

  async getRepository(owner, repo) {
    const response = await api.get(`/api/github/repos/${owner}/${repo}`)
    return response.data.data.repository
  },

  async getRepositoryCommits(owner, repo, page = 1, perPage = 30) {
    const response = await api.get(`/api/github/repos/${owner}/${repo}/commits?page=${page}&perPage=${perPage}`)
    return {
      commits: response.data.data.commits,
      pagination: response.data.data.pagination
    }
  },

  async getRepositoryPullRequests(owner, repo, state = 'all', page = 1, perPage = 30) {
    const response = await api.get(`/api/github/repos/${owner}/${repo}/pulls?state=${state}&page=${page}&perPage=${perPage}`)
    return {
      pullRequests: response.data.data.pullRequests,
      pagination: response.data.data.pagination
    }
  },

  async getRepositoryBranches(owner, repo) {
    const response = await api.get(`/api/github/repos/${owner}/${repo}/branches`)
    return response.data.data.branches
  },

  async getRepositoryLanguages(owner, repo) {
    const response = await api.get(`/api/github/repos/${owner}/${repo}/languages`)
    return response.data.data.languages
  },

  async getUserActivity(days = 30) {
    const response = await api.get(`/api/github/activity?days=${days}`)
    return {
      stats: response.data.data.stats,
      repositories: response.data.data.repositories
    }
  },

  // Vercel methods
  async getVercelProjects() {
    const response = await api.get('/api/vercel/projects')
    return {
      projects: response.data.data.projects,
      pagination: response.data.data.pagination
    }
  },

  async getVercelProject(projectId) {
    const response = await api.get(`/api/vercel/projects/${projectId}`)
    return response.data.data.project
  },

  async getProjectDeployments(projectId, limit = 20) {
    const response = await api.get(`/api/vercel/projects/${projectId}/deployments?limit=${limit}`)
    return {
      deployments: response.data.data.deployments,
      pagination: response.data.data.pagination
    }
  },

  async getDeployment(deploymentId) {
    const response = await api.get(`/api/vercel/deployments/${deploymentId}`)
    return response.data.data.deployment
  },

  async getDeploymentStatus() {
    const response = await api.get('/api/vercel/status')
    return response.data.data.deploymentStatus
  },

  // Pull Requests API methods
  async getPullRequests() {
    const response = await api.get('/api/github/pull-requests')
    return response.data.data
  },

  // GitHub Statistics API methods
  async getGitHubStats() {
    const response = await api.get('/api/github/stats')
    return response.data.data
  },

  // Debug method
  async debugConnection() {
    const response = await api.get('/auth/debug')
    return response.data
  },

  // Health check
  async getHealthStatus() {
    const response = await api.get('/health')
    return response.data
  }
}

export { api }