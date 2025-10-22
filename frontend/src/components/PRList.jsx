import { motion } from 'framer-motion'
import { GitPullRequest, User, Clock, ExternalLink, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { formatRelativeTime, truncateText } from '../lib/utils'
import Badge from './ui/Badge'

const PRList = ({ pullRequests, repoName }) => {
  if (!pullRequests || pullRequests.length === 0) {
    return (
      <div className="text-center py-8">
        <GitPullRequest className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-600 mb-2">No pull requests found</h3>
        <p className="text-gray-500">This repository doesn't have any pull requests yet.</p>
      </div>
    )
  }

  const getStatusIcon = (state, merged) => {
    if (merged) return <CheckCircle className="h-4 w-4 text-green-500" />
    if (state === 'closed') return <XCircle className="h-4 w-4 text-red-500" />
    if (state === 'open') return <AlertCircle className="h-4 w-4 text-blue-500" />
    return <GitPullRequest className="h-4 w-4 text-gray-500" />
  }

  const getStatusBadge = (state, merged) => {
    if (merged) return <Badge variant="success" size="sm">Merged</Badge>
    if (state === 'closed') return <Badge variant="danger" size="sm">Closed</Badge>
    if (state === 'open') return <Badge variant="primary" size="sm">Open</Badge>
    return <Badge variant="secondary" size="sm">{state}</Badge>
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Pull Requests</h3>
      <div className="space-y-3">
        {pullRequests.map((pr, index) => (
          <motion.div
            key={pr.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  {getStatusIcon(pr.state, pr.merged)}
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-sm font-medium text-gray-900">
                        {truncateText(pr.title, 60)}
                      </h4>
                      {getStatusBadge(pr.state, pr.merged)}
                    </div>
                    
                    {pr.body && (
                      <p className="text-sm text-gray-600 mb-2">
                        {truncateText(pr.body, 100)}
                      </p>
                    )}
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{pr.user?.login || 'Unknown'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{formatRelativeTime(pr.created_at)}</span>
                      </div>
                      {pr.comments > 0 && (
                        <span className="text-gray-500">
                          {pr.comments} comment{pr.comments !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <span className="text-xs text-gray-500">
                      #{pr.number}
                    </span>
                    <a
                      href={pr.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default PRList