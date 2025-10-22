const axios = require('axios');

class VercelClient {
  constructor(apiToken) {
    this.client = axios.create({
      baseURL: 'https://api.vercel.com',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json'
      }
    });
  }

  // Get all deployments
  async getDeployments(limit = 20) {
    try {
      const response = await this.client.get('/v6/deployments', {
        params: {
          limit
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching Vercel deployments:', error.response?.data || error.message);
      throw error;
    }
  }

  // Get deployment by ID
  async getDeployment(deploymentId) {
    try {
      const response = await this.client.get(`/v13/deployments/${deploymentId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching deployment ${deploymentId}:`, error.response?.data || error.message);
      throw error;
    }
  }

  // Get deployment logs
  async getDeploymentLogs(deploymentId) {
    try {
      const response = await this.client.get(`/v2/deployments/${deploymentId}/events`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching logs for deployment ${deploymentId}:`, error.response?.data || error.message);
      throw error;
    }
  }

  // Get projects
  async getProjects() {
    try {
      const response = await this.client.get('/v9/projects');
      return response.data;
    } catch (error) {
      console.error('Error fetching Vercel projects:', error.response?.data || error.message);
      throw error;
    }
  }

  // Get project by name
  async getProject(projectName) {
    try {
      const response = await this.client.get(`/v9/projects/${projectName}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching project ${projectName}:`, error.response?.data || error.message);
      throw error;
    }
  }

  // Get deployment status for a specific repository
  async getDeploymentStatus(owner, repo) {
    try {
      const projects = await this.getProjects();
      const project = projects.projects.find(p => 
        p.name === repo && p.gitRepository?.repo === `${owner}/${repo}`
      );
      
      if (!project) {
        return { status: 'not_deployed', message: 'No Vercel deployment found for this repository' };
      }

      const deployments = await this.getDeployments();
      const repoDeployments = deployments.deployments.filter(d => 
        d.project === project.id
      );

      if (repoDeployments.length === 0) {
        return { status: 'no_deployments', message: 'No deployments found' };
      }

      const latestDeployment = repoDeployments[0];
      return {
        status: latestDeployment.state,
        url: latestDeployment.url,
        createdAt: latestDeployment.createdAt,
        project: project.name,
        deployment: latestDeployment
      };
    } catch (error) {
      console.error(`Error fetching deployment status for ${owner}/${repo}:`, error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = VercelClient;
