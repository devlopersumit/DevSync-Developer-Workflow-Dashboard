import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Github, 
  GitBranch, 
  Star, 
  Eye, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Activity,
  Zap,
  Plus,
  ExternalLink
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { apiClient } from '../lib/api'
import RepoCard from '../components/RepoCard'
import AlertsBell from '../components/AlertsBell'
import Button from '../components/ui/Button'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'
import { formatNumber, formatRelativeTime } from '../lib/utils'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [repos, setRepos] = useState([])
  const [vercelProjects, setVercelProjects] = useState([])
  const [deploymentStatus, setDeploymentStatus] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({
    totalRepos: 0,
    totalCommits: 0,
    openPRs: 0,
    deployments: 0,
    totalStars: 0,
    totalForks: 0
  })

  useEffect(() => {
    if (isAuthenticated) {
      fetchRepos()
      
      // Set up real-time refresh every 5 minutes
      const interval = setInterval(() => {
        fetchRepos()
      }, 5 * 60 * 1000) // 5 minutes
      
      return () => clearInterval(interval)
    }
    
    // Check for GitHub OAuth configuration error
    const urlParams = new URLSearchParams(window.location.search)
    const error = urlParams.get('error')
    
    if (error === 'github_oauth_not_configured') {
      setError('GitHub OAuth is not configured. Please contact the administrator to set up GitHub integration.')
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname)
    }
  }, [isAuthenticated])

  const fetchRepos = async () => {
    try {
      setLoading(true)
      
        // Check if user has GitHub access (OAuth users)
        if (user?.githubId) {
          try {
            // Fetch real GitHub statistics and repositories
            const [reposResponse, statsResponse] = await Promise.all([
              apiClient.getRepositories(1, 20).catch(err => {
                console.warn('Repositories fetch failed:', err)
                return { repositories: [] }
              }),
              apiClient.getGitHubStats().catch(err => {
                console.warn('Stats fetch failed:', err)
                return {
                  totalRepos: 0,
                  totalCommits: 0,
                  openIssues: 0,
                  totalStars: 0,
                  totalForks: 0
                }
              })
            ])
            
            setRepos(reposResponse.repositories)
            
            // Use real GitHub statistics
            setStats({
              totalRepos: statsResponse.totalRepos,
              totalCommits: statsResponse.totalCommits,
              openPRs: statsResponse.openIssues,
              totalStars: statsResponse.totalStars,
              totalForks: statsResponse.totalForks,
              deployments: 0 // Will be updated below
            })
            
            // Fetch Vercel data
            try {
              const [vercelResponse, deploymentResponse] = await Promise.all([
                apiClient.getVercelProjects().catch(err => {
                  console.warn('Vercel projects fetch failed:', err)
                  return { projects: [] }
                }),
                apiClient.getDeploymentStatus().catch(err => {
                  console.warn('Deployment status fetch failed:', err)
                  return []
                })
              ])
              
              setVercelProjects(vercelResponse.projects || [])
              setDeploymentStatus(deploymentResponse || [])
              
              // Update deployments count
              setStats(prev => ({
                ...prev,
                deployments: vercelResponse.projects?.length || 0
              }))
            } catch (vercelError) {
              console.warn('Vercel API error:', vercelError)
              // Keep GitHub stats, just no Vercel data
            }
          } catch (githubError) {
            console.error('GitHub API error:', githubError)
            // Fallback to demo data for GitHub users
            setRepos([])
            setStats({
              totalRepos: 0,
              totalCommits: 0,
              openPRs: 0,
              deployments: 0,
              totalStars: 0,
              totalForks: 0
            })
          }
      } else {
        // For email/password users, show welcome message and GitHub connection option
        setRepos([])
        setVercelProjects([])
        setDeploymentStatus([])
        setStats({
          totalRepos: 0,
          totalCommits: 0,
          openPRs: 0,
          deployments: 0,
          totalStars: 0,
          totalForks: 0
        })
      }
    } catch (err) {
      console.error('Error fetching data:', err)
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={Github}
          title="Authentication Required"
          description="Please sign in to access your developer dashboard and view your repositories."
          action={
            <Button onClick={() => navigate('/login')}>
              Sign In
            </Button>
          }
        />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="h-8 bg-gray-200 rounded w-48 mb-2 animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-64 animate-pulse" />
            </div>
            <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-8 bg-gray-200 rounded w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="animate-pulse">
            <CardHeader>
              <div className="h-6 bg-gray-200 rounded w-1/3" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-3 bg-gray-200 rounded w-full" />
                    <div className="h-3 bg-gray-200 rounded w-3/4" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const statCards = [
    {
      title: 'Total Repositories',
      value: stats.totalRepos,
      icon: Github,
      color: 'blue',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Total Commits',
      value: formatNumber(stats.totalCommits),
      icon: GitBranch,
      color: 'green',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Open Issues',
      value: stats.openPRs,
      icon: AlertCircle,
      color: 'yellow',
      change: '-3%',
      changeType: 'negative'
    },
    {
      title: 'Total Stars',
      value: formatNumber(stats.totalStars),
      icon: Star,
      color: 'purple',
      change: '+15%',
      changeType: 'positive'
    }
  ]

  const quickActions = [
    {
      title: 'Create Repository',
      description: 'Start a new project on GitHub',
      icon: Plus,
      color: 'blue',
      href: 'https://github.com/new'
    },
    {
      title: 'View Pull Requests',
      description: 'Review and manage open PRs',
      icon: GitBranch,
      color: 'green',
      href: '/pull-requests'
    },
    {
      title: 'Deploy to Vercel',
      description: 'Deploy your latest changes',
      icon: Zap,
      color: 'purple',
      href: 'https://vercel.com'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Welcome back, <span className="font-medium">{user?.displayName}</span>
            </p>
          </div>
          <AlertsBell />
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {statCards.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                        <div className="flex items-center mt-2">
                          <Badge 
                            variant={stat.changeType === 'positive' ? 'success' : 'warning'}
                            size="sm"
                          >
                            {stat.change}
                          </Badge>
                          <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg ${
                        stat.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900' :
                        stat.color === 'green' ? 'bg-green-100 dark:bg-green-900' :
                        stat.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900' :
                        stat.color === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900' :
                        'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <Icon className={`h-6 w-6 ${
                          stat.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                          stat.color === 'green' ? 'text-green-600 dark:text-green-400' :
                          stat.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                          stat.color === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                          'text-gray-600 dark:text-gray-400'
                        }`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Recent Repositories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Repositories</CardTitle>
                  <CardDescription>
                    Your most recently updated repositories
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {error ? (
                <EmptyState
                  icon={AlertCircle}
                  title="Failed to load repositories"
                  description={error}
                  action={
                    <Button onClick={fetchRepos}>
                      Try Again
                    </Button>
                  }
                />
              ) : repos.length === 0 ? (
                user?.githubId ? (
                  <EmptyState
                    icon={Github}
                    title="No repositories found"
                    description="Start by creating a repository on GitHub to see it here."
                    action={
                      <Button 
                        onClick={() => window.open('https://github.com/new', '_blank')}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create Repository
                      </Button>
                    }
                  />
                ) : (
                  <EmptyState
                    icon={Github}
                    title="Connect Your GitHub Account"
                    description="Connect your GitHub account to view your repositories, commits, and deployment statuses."
                    action={
                      <div className="space-y-3">
                        <Button 
                          onClick={() => {
                            const token = localStorage.getItem('token')
                            if (!token) {
                              toast.error('Please log in to connect GitHub')
                              return
                            }
                            
                            const apiUrl = import.meta.env.VITE_API_URL || 'https://syncly-backend-uh17.onrender.com'
                            window.location.href = `${apiUrl}/auth/github/link?token=${encodeURIComponent(token)}`
                          }}
                        >
                          <Github className="h-4 w-4 mr-2" />
                          Connect GitHub
                        </Button>
                        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                          If GitHub connection doesn't work, GitHub OAuth may not be configured.
                        </p>
                      </div>
                    }
                  />
                )
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {repos.slice(0, 6).map((repo, index) => (
                    <motion.div
                      key={repo.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <RepoCard repo={repo} />
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Vercel Projects */}
        {user?.githubId && vercelProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Vercel Projects</CardTitle>
                    <CardDescription>
                      Your deployed projects on Vercel
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => window.open('https://vercel.com', '_blank')}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vercelProjects.slice(0, 6).map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <Card className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-sm truncate text-gray-900 dark:text-white">{project.name}</h3>
                            <Badge variant="secondary" size="sm">
                              {project.framework || 'Unknown'}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                            {project.description || 'No description available'}
                          </p>
                          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                            <span>Updated {formatRelativeTime(project.updatedAt)}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => window.open(project.link, '_blank')}
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Deployment Status */}
        {user?.githubId && deploymentStatus.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Deployment Status</CardTitle>
                <CardDescription>
                  Latest deployment status for your projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {deploymentStatus.slice(0, 5).map((deployment, index) => (
                    <motion.div
                      key={deployment.projectId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          deployment.status === 'READY' ? 'bg-green-500' :
                          deployment.status === 'BUILDING' ? 'bg-yellow-500' :
                          deployment.status === 'ERROR' ? 'bg-red-500' :
                          'bg-gray-500'
                        }`} />
                        <div>
                          <h4 className="font-medium text-sm text-gray-900 dark:text-white">{deployment.projectName}</h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {deployment.status === 'READY' ? 'Deployed successfully' :
                             deployment.status === 'BUILDING' ? 'Building...' :
                             deployment.status === 'ERROR' ? 'Deployment failed' :
                             'Unknown status'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {deployment.url && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(deployment.url, '_blank')}
                          >
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        )}
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {deployment.createdAt ? formatRelativeTime(deployment.createdAt) : 'Unknown'}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common tasks to help you get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <motion.div
                      key={action.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <Button
                        variant="outline"
                        className="w-full h-auto p-4 justify-start"
                        onClick={() => {
                          if (action.href.startsWith('http')) {
                            window.open(action.href, '_blank')
                          } else {
                            window.location.href = action.href
                          }
                        }}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            action.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900' :
                            action.color === 'green' ? 'bg-green-100 dark:bg-green-900' :
                            action.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900' :
                            'bg-gray-100 dark:bg-gray-800'
                          }`}>
                            <Icon className={`h-5 w-5 ${
                              action.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                              action.color === 'green' ? 'text-green-600 dark:text-green-400' :
                              action.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                              'text-gray-600 dark:text-gray-400'
                            }`} />
                          </div>
                          <div className="text-left">
                            <p className="font-medium text-gray-900 dark:text-white">{action.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{action.description}</p>
                          </div>
                        </div>
                      </Button>
                    </motion.div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
