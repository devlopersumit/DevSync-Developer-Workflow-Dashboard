import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Github, 
  Star, 
  GitBranch, 
  Eye, 
  ExternalLink,
  Calendar,
  Code,
  AlertCircle,
  Search,
  Filter,
  SortAsc,
  SortDesc
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { apiClient } from '../lib/api'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import EmptyState from '../components/ui/EmptyState'
import { formatRelativeTime, getLanguageColor } from '../lib/utils'

const Repositories = () => {
  const { user, isAuthenticated } = useAuth()
  const [repos, setRepos] = useState([])
  const [filteredRepos, setFilteredRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('updated')
  const [filterBy, setFilterBy] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    if (isAuthenticated && user?.githubId) {
      fetchRepositories()
    } else {
      setLoading(false)
    }
  }, [isAuthenticated, user])

  useEffect(() => {
    filterAndSortRepos()
  }, [repos, searchTerm, sortBy, filterBy])

  const fetchRepositories = async () => {
    try {
      setLoading(true)
      const response = await apiClient.getRepositories(currentPage, 50)
      setRepos(response.repositories)
      setTotalPages(Math.ceil(response.pagination.total / 50))
    } catch (err) {
      console.error('Error fetching repositories:', err)
      setError('Failed to load repositories')
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortRepos = () => {
    let filtered = [...repos]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(repo => 
        repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        repo.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by type
    if (filterBy === 'public') {
      filtered = filtered.filter(repo => !repo.private)
    } else if (filterBy === 'private') {
      filtered = filtered.filter(repo => repo.private)
    } else if (filterBy === 'fork') {
      filtered = filtered.filter(repo => repo.fork)
    }

    // Sort repositories
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'stars':
          return b.stargazers_count - a.stargazers_count
        case 'forks':
          return b.forks_count - a.forks_count
        case 'updated':
        default:
          return new Date(b.updated_at) - new Date(a.updated_at)
      }
    })

    setFilteredRepos(filtered)
  }

  const handleRepoClick = (repo) => {
    window.open(repo.html_url, '_blank')
  }

  const handleCommitsClick = (repo) => {
    window.open(`${repo.html_url}/commits`, '_blank')
  }

  const handleIssuesClick = (repo) => {
    window.open(`${repo.html_url}/issues`, '_blank')
  }

  const handlePullRequestsClick = (repo) => {
    window.open(`${repo.html_url}/pulls`, '_blank')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={Github}
          title="Authentication Required"
          description="Please sign in to view your repositories"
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
          icon={Github}
          title="Connect Your GitHub Account"
          description="Connect your GitHub account to view your repositories"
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
        <LoadingSpinner size="lg" text="Loading repositories..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <EmptyState
          icon={AlertCircle}
          title="Failed to load repositories"
          description={error}
          action={
            <Button onClick={fetchRepositories}>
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
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Repositories</h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
              {filteredRepos.length} of {repos.length} repositories
            </p>
          </div>
          <Button
            onClick={() => window.open('https://github.com/new', '_blank')}
            className="w-full sm:w-auto"
          >
            <Github className="h-4 w-4 mr-2" />
            New Repository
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
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search repositories..."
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
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                    <option value="fork">Forks</option>
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="updated">Last updated</option>
                    <option value="name">Name</option>
                    <option value="stars">Stars</option>
                    <option value="forks">Forks</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Repositories Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredRepos.map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <Github className="h-5 w-5 text-gray-600" />
                      <CardTitle className="text-lg truncate">{repo.name}</CardTitle>
                    </div>
                    <div className="flex items-center space-x-1">
                      {repo.private && (
                        <Badge variant="secondary" size="sm">Private</Badge>
                      )}
                      {repo.fork && (
                        <Badge variant="outline" size="sm">Fork</Badge>
                      )}
                    </div>
                  </div>
                  {repo.description && (
                    <p className="text-sm text-gray-600 line-clamp-2 mt-2">
                      {repo.description}
                    </p>
                  )}
                </CardHeader>
                <CardContent className="pt-0">
                  {/* Language */}
                  {repo.language && (
                    <div className="flex items-center space-x-2 mb-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getLanguageColor(repo.language) }}
                      />
                      <span className="text-sm text-gray-600">{repo.language}</span>
                    </div>
                  )}

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4" />
                        <span>{repo.stargazers_count}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <GitBranch className="h-4 w-4" />
                        <span>{repo.forks_count}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{repo.watchers_count}</span>
                      </div>
                    </div>
                    <span className="text-xs">
                      Updated {formatRelativeTime(repo.updated_at)}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleRepoClick(repo)}
                      className="flex-1"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCommitsClick(repo)}
                    >
                      <Code className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleIssuesClick(repo)}
                    >
                      <AlertCircle className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handlePullRequestsClick(repo)}
                    >
                      <GitBranch className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredRepos.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <EmptyState
              icon={Github}
              title="No repositories found"
              description={searchTerm ? "Try adjusting your search terms" : "Create your first repository on GitHub"}
              action={
                <Button onClick={() => window.open('https://github.com/new', '_blank')}>
                  <Github className="h-4 w-4 mr-2" />
                  Create Repository
                </Button>
              }
            />
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Repositories
