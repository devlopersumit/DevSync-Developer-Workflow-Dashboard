import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Zap, 
  ExternalLink, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Search,
  Filter,
  GitBranch,
  Calendar,
  Globe,
  Activity,
  RefreshCw
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { apiClient } from '../lib/api'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'
import { formatRelativeTime } from '../lib/utils'

const Deployments = () => {
  const { user, isAuthenticated } = useAuth()
  const [deployments, setDeployments] = useState([])
  const [vercelProjects, setVercelProjects] = useState([])
  const [filteredDeployments, setFilteredDeployments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('updated')

  useEffect(() => {
    if (isAuthenticated && user?.githubId) {
      fetchDeployments()
    } else {
      setLoading(false)
    }
  }, [isAuthenticated, user])

  useEffect(() => {
    filterAndSortDeployments()
  }, [deployments, searchTerm, filterBy, sortBy])

  const fetchDeployments = async () => {
    try {
      setLoading(true)
      setError(null)
      
      console.log('🔍 Fetching deployments...')
      
      // Fetch Vercel projects and deployments
      const [vercelResponse, deploymentResponse] = await Promise.all([
        apiClient.getVercelProjects().catch((err) => {
          console.error('❌ Failed to fetch Vercel projects:', err)
          return { projects: [] }
        }),
        apiClient.getDeploymentStatus().catch((err) => {
          console.error('❌ Failed to fetch deployment status:', err)
          return []
        })
      ])

      console.log('✅ Vercel projects response:', vercelResponse)
      console.log('✅ Deployment status response:', deploymentResponse)

      // Set real data from APIs with fallbacks
      const projects = vercelResponse?.projects || []
      const deployments = deploymentResponse || []
      
      console.log(`📦 Setting ${projects.length} projects and ${deployments.length} deployments`)
      
      setVercelProjects(projects)
      setDeployments(deployments)
      
      if (projects.length === 0 && deployments.length === 0) {
        console.warn('⚠️ No deployments found. Check if VERCEL_API_TOKEN is configured in backend.')
      }
    } catch (err) {
      console.error('❌ Error fetching deployments:', err)
      setError('Failed to load deployments. Check console for details.')
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortDeployments = () => {
    let filtered = [...deployments]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(deployment => 
        deployment.projectName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        deployment.url?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (filterBy === 'ready') {
      filtered = filtered.filter(deployment => deployment.status === 'READY')
    } else if (filterBy === 'building') {
      filtered = filtered.filter(deployment => deployment.status === 'BUILDING')
    } else if (filterBy === 'error') {
      filtered = filtered.filter(deployment => deployment.status === 'ERROR')
    }

    // Sort deployments
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt)
        case 'updated':
        default:
          return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt)
      }
    })

    setFilteredDeployments(filtered)
  }

  const getStatusIcon = (deployment) => {
    switch (deployment.status) {
      case 'READY':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'BUILDING':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'ERROR':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (deployment) => {
    switch (deployment.status) {
      case 'READY':
        return <Badge variant="default" size="sm" className="bg-green-100 text-green-800">Deployed</Badge>
      case 'BUILDING':
        return <Badge variant="default" size="sm" className="bg-yellow-100 text-yellow-800">Building</Badge>
      case 'ERROR':
        return <Badge variant="destructive" size="sm">Failed</Badge>
      default:
        return <Badge variant="secondary" size="sm">Unknown</Badge>
    }
  }

  const handleDeploymentClick = (deployment) => {
    if (deployment.url) {
      window.open(deployment.url, '_blank')
    }
  }

  const handleVercelClick = () => {
    window.open('https://vercel.com/dashboard', '_blank')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={Zap}
          title="Authentication Required"
          description="Please sign in to view your deployments"
          action={
            <Button onClick={() => window.location.href = '/login'}>
              Sign In
            </Button>
          }
        />
      </div>
    )
  }

  if (!user?.githubId) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={Zap}
          title="Connect Your GitHub Account"
          description="Connect your GitHub account to view your deployments"
          action={
            <Button 
              onClick={() => {
                const apiUrl = import.meta.env.VITE_API_URL || 'https://syncly-backend-uh17.onrender.com'
                window.location.href = `${apiUrl}/auth/github`
              }}
            >
              <Zap className="h-4 w-4 mr-2" />
              Connect GitHub
            </Button>
          }
        />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading deployments..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={AlertTriangle}
          title="Failed to load deployments"
          description={error}
          action={
            <Button onClick={fetchDeployments}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Deployments</h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
              {filteredDeployments.length} deployments • {vercelProjects.length} Vercel projects
            </p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <Button
              variant="outline"
              onClick={() => window.open('https://vercel.com/new', '_blank')}
              className="w-full sm:w-auto"
            >
              <Zap className="h-4 w-4 mr-2" />
              Deploy to Vercel
            </Button>
            <Button
              onClick={handleVercelClick}
              className="w-full sm:w-auto"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Vercel Dashboard
            </Button>
          </div>
        </motion.div>

        {/* Vercel Projects Overview */}
        {vercelProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-blue-500" />
                  <span>Vercel Projects</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vercelProjects.slice(0, 6).map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                    >
                      <Card className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-sm truncate">{project.name}</h3>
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
                              onClick={() => window.open(project.link || `https://${project.name}.vercel.app`, '_blank')}
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </div>
                          {/* Real Project URL */}
                          {project.link && (
                            <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-700 rounded text-xs">
                              <div className="flex items-start space-x-1">
                                <Globe className="h-3 w-3 text-gray-400 dark:text-gray-300 flex-shrink-0 mt-0.5" />
                                <a 
                                  href={project.link} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 break-all"
                                >
                                  {project.link}
                                </a>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search deployments..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Filter */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <select
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value)}
                    className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All</option>
                    <option value="ready">Deployed</option>
                    <option value="building">Building</option>
                    <option value="error">Failed</option>
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="updated">Last updated</option>
                    <option value="created">Created</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Deployments List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {filteredDeployments.map((deployment, index) => (
            <motion.div
              key={deployment.id || deployment.projectId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      {getStatusIcon(deployment)}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base sm:text-lg text-gray-900 dark:text-white truncate">
                          {deployment.projectName || 'Unknown Project'}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-1">
                          <div className="flex items-center space-x-1">
                            <GitBranch className="h-4 w-4 flex-shrink-0" />
                            <span className="truncate">{deployment.branch || 'main'}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4 flex-shrink-0" />
                            <span className="truncate">
                              {deployment.status === 'READY' ? 'Deployed' : 
                               deployment.status === 'BUILDING' ? 'Building' : 
                               deployment.status === 'ERROR' ? 'Failed' : 'Unknown'} {formatRelativeTime(deployment.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end space-x-3">
                      {getStatusBadge(deployment)}
                      {deployment.url && (
                        <Button
                          size="sm"
                          onClick={() => handleDeploymentClick(deployment)}
                          className="flex-shrink-0"
                        >
                          <Globe className="h-3 w-3 mr-1" />
                          <span className="hidden sm:inline">Visit</span>
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Deployment URL */}
                  {deployment.url && (
                    <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                        <div className="flex items-start space-x-2 min-w-0 flex-1">
                          <Globe className="h-4 w-4 text-gray-400 dark:text-gray-300 flex-shrink-0 mt-0.5" />
                          <div className="min-w-0 flex-1">
                            <span className="text-sm text-gray-600 dark:text-gray-300 block sm:inline">Live URL:</span>
                            <a 
                              href={deployment.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 break-all sm:break-normal block sm:inline sm:ml-1"
                            >
                              {deployment.url}
                            </a>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeploymentClick(deployment)}
                          className="flex-shrink-0 self-start sm:self-center"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredDeployments.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <EmptyState
              icon={Zap}
              title="No deployments found"
              description={searchTerm ? "Try adjusting your search terms" : "Deploy your first project to Vercel"}
              action={
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
                  <Button 
                    onClick={() => window.open('https://vercel.com/new', '_blank')}
                    className="w-full sm:w-auto"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Deploy to Vercel
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={handleVercelClick}
                    className="w-full sm:w-auto"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Vercel Dashboard
                  </Button>
                </div>
              }
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Deployments
