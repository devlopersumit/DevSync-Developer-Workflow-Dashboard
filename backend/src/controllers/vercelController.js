const axios = require('axios');
const { AppError, catchAsync } = require('../utils/errorHandler');
const logger = require('../utils/logger');

class VercelClient {
  constructor(apiToken) {
    this.apiToken = apiToken;
    this.baseURL = 'https://api.vercel.com';
    this.headers = {
      'Authorization': `Bearer ${apiToken}`,
      'Content-Type': 'application/json'
    };
  }

  async makeRequest(endpoint, params = {}) {
    try {
      const response = await axios.get(`${this.baseURL}${endpoint}`, {
        headers: this.headers,
        params
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new AppError('Vercel authentication failed', 401);
      }
      if (error.response?.status === 403) {
        throw new AppError('Vercel API access denied', 403);
      }
      throw new AppError(`Vercel API error: ${error.message}`, error.response?.status || 500);
    }
  }

  async getProjects() {
    return await this.makeRequest('/v9/projects');
  }

  async getProject(projectId) {
    return await this.makeRequest(`/v9/projects/${projectId}`);
  }

  async getDeployments(projectId) {
    return await this.makeRequest(`/v6/deployments`, {
      projectId
    });
  }

  async getDeployment(deploymentId) {
    return await this.makeRequest(`/v13/deployments/${deploymentId}`);
  }
}

/**
 * Get user's Vercel projects
 */
const getVercelProjects = catchAsync(async (req, res) => {
  const { teamId } = req.query;
  
  if (!process.env.VERCEL_API_TOKEN) {
    throw new AppError('Vercel API token not configured', 503);
  }

  const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
  const projects = await vercelClient.getProjects();

  logger.info(`Fetched ${projects.projects?.length || 0} Vercel projects`);

  res.json({
    status: 'success',
    data: {
      projects: projects.projects || [],
      pagination: projects.pagination || {}
    }
  });
});

/**
 * Get specific Vercel project
 */
const getVercelProject = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  
  if (!process.env.VERCEL_API_TOKEN) {
    throw new AppError('Vercel API token not configured', 503);
  }

  const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
  const project = await vercelClient.getProject(projectId);

  logger.info(`Fetched Vercel project: ${projectId}`);

  res.json({
    status: 'success',
    data: {
      project
    }
  });
});

/**
 * Get project deployments
 */
const getProjectDeployments = catchAsync(async (req, res) => {
  const { projectId } = req.params;
  const { limit = 20 } = req.query;
  
  if (!process.env.VERCEL_API_TOKEN) {
    throw new AppError('Vercel API token not configured', 503);
  }

  const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
  const deployments = await vercelClient.getDeployments(projectId);

  logger.info(`Fetched ${deployments.deployments?.length || 0} deployments for project: ${projectId}`);

  res.json({
    status: 'success',
    data: {
      deployments: deployments.deployments || [],
      pagination: deployments.pagination || {}
    }
  });
});

/**
 * Get deployment details
 */
const getDeployment = catchAsync(async (req, res) => {
  const { deploymentId } = req.params;
  
  if (!process.env.VERCEL_API_TOKEN) {
    throw new AppError('Vercel API token not configured', 503);
  }

  const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
  const deployment = await vercelClient.getDeployment(deploymentId);

  logger.info(`Fetched deployment: ${deploymentId}`);

  res.json({
    status: 'success',
    data: {
      deployment
    }
  });
});

/**
 * Get deployment status summary
 */
const getDeploymentStatus = catchAsync(async (req, res) => {
  if (!process.env.VERCEL_API_TOKEN) {
    throw new AppError('Vercel API token not configured', 503);
  }

  const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
  const projects = await vercelClient.getProjects();

  // Get deployment status for all projects
  const deploymentStatus = await Promise.all(
    (projects.projects || []).slice(0, 10).map(async (project) => {
      try {
        const deployments = await vercelClient.getDeployments(project.id);
        const latestDeployment = deployments.deployments?.[0];
        
        return {
          projectId: project.id,
          projectName: project.name,
          status: latestDeployment?.state || 'unknown',
          url: latestDeployment?.url,
          createdAt: latestDeployment?.createdAt,
          updatedAt: latestDeployment?.updatedAt
        };
      } catch (error) {
        logger.warn(`Failed to get deployments for project ${project.id}:`, error.message);
        return {
          projectId: project.id,
          projectName: project.name,
          status: 'error',
          error: error.message
        };
      }
    })
  );

  logger.info(`Generated deployment status for ${deploymentStatus.length} projects`);

  res.json({
    status: 'success',
    data: {
      deploymentStatus
    }
  });
});

module.exports = {
  getVercelProjects,
  getVercelProject,
  getProjectDeployments,
  getDeployment,
  getDeploymentStatus
};