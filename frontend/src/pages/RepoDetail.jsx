import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Github, 
  GitBranch, 
  Star, 
  Eye, 
  GitCommit, 
  GitPullRequest, 
  Clock,
  ExternalLink,
  Code,
  Users,
  AlertCircle,
  ArrowLeft
} from 'lucide-react'
import { api } from '../lib/api'
import CommitList from '../components/CommitList'
import PRList from '../components/PRList'
import DeploymentStatus from '../components/DeploymentStatus'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'
import { formatRelativeTime, getLanguageColor } from '../lib/utils'

const RepoDetail = () => {
  const { owner, repo } = useParams()
  const [repoData, setRepoData] = useState(null)
  const [commits, setCommits] = useState([])
  const [pullRequests, setPullRequests] = useState([])
  const [deploymentStatus, setDeploymentStatus] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('commits')

  useEffect(() => {
    fetchRepoData()
  }, [owner, repo])

  const fetchRepoData = async () => {
    try {
      setLoading(true)
      const [repoResponse, commitsResponse, prsResponse, deploymentResponse] = await Promise.allSettled([
        api.get(`/api/repos/${owner}/${repo}`),
        api.get(`/api/repos/${owner}/${repo}/commits?perPage=10`),
        api.get(`/api/repos/${owner}/${repo}/pulls?perPage=10`),
        api.get(`/api/repos/${owner}/${repo}/deployment-status`)
      ])

      if (repoResponse.status === 'fulfilled') {
        setRepoData(repoResponse.value.data)
      }

      if (commitsResponse.status === 'fulfilled') {
        setCommits(commitsResponse.value.data.commits)
      }

      if (prsResponse.status === 'fulfilled') {
        setPullRequests(prsResponse.value.data.pullRequests)
      }

      if (deploymentResponse.status === 'fulfilled') {
        setDeploymentStatus(deploymentResponse.value.data)
      }
    } catch (err) {
      console.error('Error fetching repo data:', err)
      setError('Failed to load repository data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center space-x-4">
            <div className="h-8 w-8 bg-gray-200 rounded animate-pulse" />
            <div className="h-8 bg-gray-200 rounded w-48 animate-pulse" />
          </div>
          
          <Card className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-8 bg-gray-200 rounded w-1/3 mb-4" />
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-3/4" />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-6 bg-gray-200 rounded w-1/4 mb-4" />
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-16 bg-gray-200 rounded" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            <div>
              <Card className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-20 bg-gray-200 rounded" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <EmptyState
          icon={AlertCircle}
          title="Failed to load repository"
          description={error}
          action={
            <Button asChild>
              <Link to="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          }
        />
      </div>
    )
  }

  if (!repoData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <EmptyState
          icon={Github}
          title="Repository not found"
          description="The repository you're looking for doesn't exist or you don't have access to it."
          action={
            <Button asChild>
              <Link to="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Button variant="ghost" asChild>
            <Link to="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </motion.div>

        {/* Repository Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Github className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">{repoData.name}</h1>
                      <p className="text-gray-600">{repoData.full_name}</p>
                    </div>
                  </div>
                  
                  {repoData.description && (
                    <p className="text-gray-700 mb-4">{repoData.description}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Star className="h-4 w-4" />
                      <span className="font-medium">{repoData.stargazers_count}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Eye className="h-4 w-4" />
                      <span className="font-medium">{repoData.watchers_count}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <GitBranch className="h-4 w-4" />
                      <span className="font-medium">{repoData.forks_count}</span>
                    </div>
                    {repoData.language && (
                      <div className="flex items-center space-x-1 text-gray-600">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getLanguageColor(repoData.language) }}
                        />
                        <span className="font-medium">{repoData.language}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Users className="h-4 w-4" />
                      <span className="font-medium">{repoData.open_issues_count} issues</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" asChild>
                    <a
                      href={repoData.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Deployment Status */}
        {deploymentStatus && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <DeploymentStatus 
              status={deploymentStatus} 
              repoName={repoData.name}
              repoOwner={repoData.owner.login}
            />
          </motion.div>
        )}

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-0">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  <button
                    onClick={() => setActiveTab('commits')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'commits'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <GitCommit className="h-4 w-4 inline mr-2" />
                    Commits
                  </button>
                  <button
                    onClick={() => setActiveTab('pulls')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'pulls'
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <GitPullRequest className="h-4 w-4 inline mr-2" />
                    Pull Requests
                  </button>
                </nav>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                <div className="lg:col-span-2">
                  {activeTab === 'commits' && (
                    <CommitList commits={commits} repoName={repoData.name} />
                  )}
                  {activeTab === 'pulls' && (
                    <PRList pullRequests={pullRequests} repoName={repoData.name} />
                  )}
                </div>

                <div className="space-y-6">
                  {/* Repository Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Repository Info</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Default Branch</span>
                        <span className="font-medium">{repoData.default_branch}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Size</span>
                        <span className="font-medium">{repoData.size} KB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Created</span>
                        <span className="font-medium">
                          {new Date(repoData.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Updated</span>
                        <span className="font-medium">
                          {formatRelativeTime(repoData.updated_at)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Private</span>
                        <Badge variant={repoData.private ? 'warning' : 'success'}>
                          {repoData.private ? 'Yes' : 'No'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        asChild
                      >
                        <a
                          href={`${repoData.html_url}/branches`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GitBranch className="h-4 w-4 mr-2 text-blue-500" />
                          View Branches
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        asChild
                      >
                        <a
                          href={`${repoData.html_url}/issues`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <AlertCircle className="h-4 w-4 mr-2 text-yellow-500" />
                          View Issues
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        asChild
                      >
                        <a
                          href={`${repoData.html_url}/pulls`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GitPullRequest className="h-4 w-4 mr-2 text-green-500" />
                          View Pull Requests
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

export default RepoDetail
