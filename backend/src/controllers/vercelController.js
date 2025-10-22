const VercelClient = require('../lib/vercelClient');

// Get all deployments
const getDeployments = async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    
    if (!process.env.VERCEL_API_TOKEN) {
      return res.json({
        deployments: [],
        message: 'Vercel API token not configured'
      });
    }
    
    const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
    const deployments = await vercelClient.getDeployments(parseInt(limit));
    
    res.json(deployments);
  } catch (error) {
    console.error('Get deployments error:', error);
    res.status(500).json({ error: 'Failed to fetch deployments' });
  }
};

// Get deployment status for a specific repository
const getDeploymentStatus = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    
    if (!process.env.VERCEL_API_TOKEN) {
      return res.json({
        status: 'not_configured',
        message: 'Vercel API token not configured'
      });
    }
    
    const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
    const status = await vercelClient.getDeploymentStatus(owner, repo);
    
    res.json(status);
  } catch (error) {
    console.error(`Get deployment status error for ${owner}/${repo}:`, error);
    res.status(500).json({ error: 'Failed to fetch deployment status' });
  }
};

// Get deployment details
const getDeploymentDetails = async (req, res) => {
  try {
    const { deploymentId } = req.params;
    
    if (!process.env.VERCEL_API_TOKEN) {
      return res.status(400).json({ error: 'Vercel API token not configured' });
    }
    
    const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
    const deployment = await vercelClient.getDeployment(deploymentId);
    
    res.json(deployment);
  } catch (error) {
    console.error(`Get deployment details error for ${deploymentId}:`, error);
    res.status(500).json({ error: 'Failed to fetch deployment details' });
  }
};

// Get deployment logs
const getDeploymentLogs = async (req, res) => {
  try {
    const { deploymentId } = req.params;
    
    if (!process.env.VERCEL_API_TOKEN) {
      return res.status(400).json({ error: 'Vercel API token not configured' });
    }
    
    const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
    const logs = await vercelClient.getDeploymentLogs(deploymentId);
    
    res.json(logs);
  } catch (error) {
    console.error(`Get deployment logs error for ${deploymentId}:`, error);
    res.status(500).json({ error: 'Failed to fetch deployment logs' });
  }
};

// Get all projects
const getProjects = async (req, res) => {
  try {
    if (!process.env.VERCEL_API_TOKEN) {
      return res.json({
        projects: [],
        message: 'Vercel API token not configured'
      });
    }
    
    const vercelClient = new VercelClient(process.env.VERCEL_API_TOKEN);
    const projects = await vercelClient.getProjects();
    
    res.json(projects);
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

module.exports = {
  getDeployments,
  getDeploymentStatus,
  getDeploymentDetails,
  getDeploymentLogs,
  getProjects
};
