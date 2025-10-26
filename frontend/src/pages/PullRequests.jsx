import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  GitPullRequest, 
  Github, 
  CheckCircle, 
  XCircle, 
  Clock, 
  User, 
  MessageSquare,
  ExternalLink,
  Search,
  Filter,
  AlertCircle,
  GitBranch,
  Calendar
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { apiClient } from '../lib/api'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'
import { formatRelativeTime } from '../lib/utils'

const PullRequests = () => {
  const { user, isAuthenticated } = useAuth()
  const [pullRequests, setPullRequests] = useState([])
  const [filteredPRs, setFilteredPRs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('updated')

  useEffect(() => {
    if (isAuthenticated && user?.githubId) {
      fetchPullRequests()
    } else {
      setLoading(false)
    }
  }, [isAuthenticated, user])

  useEffect(() => {
    filterAndSortPRs()
  }, [pullRequests, searchTerm, filterBy, sortBy])

  const fetchPullRequests = async () => {
    try {
      setLoading(true)
      const response = await apiClient.getPullRequests()
      setPullRequests(response.pullRequests || [])
    } catch (err) {
      console.error('Error fetching pull requests:', err)
      setError('Failed to load pull requests')
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortPRs = () => {
    let filtered = [...pullRequests]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(pr => 
        pr.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pr.body?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pr.head.repo.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (filterBy === 'open') {
      filtered = filtered.filter(pr => pr.state === 'open')
    } else if (filterBy === 'closed') {
      filtered = filtered.filter(pr => pr.state === 'closed')
    } else if (filterBy === 'merged') {
      filtered = filtered.filter(pr => pr.merged_at)
    }

    // Sort PRs
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'created':
          return new Date(b.created_at) - new Date(a.created_at)
        case 'updated':
        default:
          return new Date(b.updated_at) - new Date(a.updated_at)
      }
    })

    setFilteredPRs(filtered)
  }

  const getStatusIcon = (pr) => {
    if (pr.merged_at) {
      return <CheckCircle className="h-4 w-4 text-purple-500" />
    } else if (pr.state === 'closed') {
      return <XCircle className="h-4 w-4 text-red-500" />
    } else {
      return <Clock className="h-4 w-4 text-yellow-500" />
    }
  }

  const getStatusBadge = (pr) => {
    if (pr.merged_at) {
      return <Badge variant="secondary" size="sm">Merged</Badge>
    } else if (pr.state === 'closed') {
      return <Badge variant="destructive" size="sm">Closed</Badge>
    } else {
      return <Badge variant="default" size="sm">Open</Badge>
    }
  }

  const handlePRClick = (pr) => {
    window.open(pr.html_url, '_blank')
  }

  const handleRepoClick = (pr) => {
    window.open(pr.head.repo.html_url, '_blank')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={GitPullRequest}
          title="Authentication Required"
          description="Please sign in to view your pull requests"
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
          icon={GitPullRequest}
          title="Connect Your GitHub Account"
          description="Connect your GitHub account to view your pull requests"
          action={
            <Button 
              onClick={() => {
                const apiUrl = import.meta.env.VITE_API_URL || 'https://syncly-backend-uh17.onrender.com'
                window.location.href = `${apiUrl}/auth/github`
              }}
            >
              <Github className="h-4 w-4 mr-2" />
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
        <LoadingSpinner size="lg" text="Loading pull requests..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={AlertCircle}
          title="Failed to load pull requests"
          description={error}
          action={
            <Button onClick={fetchPullRequests}>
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
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pull Requests</h1>
            <p className="text-gray-600 mt-1">
              {filteredPRs.length} pull requests
            </p>
          </div>
          <Button
            onClick={() => window.open('https://github.com/pulls', '_blank')}
          >
            <GitPullRequest className="h-4 w-4 mr-2" />
            View on GitHub
          </Button>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search pull requests..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Filter */}
                <div className="flex gap-2">
                  <select
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All</option>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                    <option value="merged">Merged</option>
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="updated">Last updated</option>
                    <option value="created">Created</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pull Requests List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {filteredPRs.map((pr, index) => (
            <motion.div
              key={pr.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* PR Header */}
                      <div className="flex items-center space-x-3 mb-3">
                        {getStatusIcon(pr)}
                        <div className="flex items-center space-x-2">
                          <GitPullRequest className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-500">
                            #{pr.number}
                          </span>
                        </div>
                        {getStatusBadge(pr)}
                      </div>

                      {/* PR Title */}
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 cursor-pointer hover:text-blue-600"
                          onClick={() => handlePRClick(pr)}>
                        {pr.title}
                      </h3>

                      {/* Repository Info */}
                      <div className="flex items-center space-x-2 mb-3">
                        <GitBranch className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {pr.head.repo.name}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRepoClick(pr)}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>

                      {/* PR Description */}
                      {pr.body && (
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {pr.body}
                        </p>
                      )}

                      {/* PR Stats */}
                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{pr.user.login}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageSquare className="h-4 w-4" />
                          <span>{pr.comments}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {pr.merged_at ? 'Merged' : pr.state === 'closed' ? 'Closed' : 'Updated'} {formatRelativeTime(pr.updated_at)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        size="sm"
                        onClick={() => handlePRClick(pr)}
                      >
                        <ExternalLink className="h-3 w-3 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredPRs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <EmptyState
              icon={GitPullRequest}
              title="No pull requests found"
              description={searchTerm ? "Try adjusting your search terms" : "You don't have any pull requests yet"}
              action={
                <Button onClick={() => window.open('https://github.com/pulls', '_blank')}>
                  <GitPullRequest className="h-4 w-4 mr-2" />
                  View on GitHub
                </Button>
              }
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default PullRequests
