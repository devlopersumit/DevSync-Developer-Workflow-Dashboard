import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Github, 
  Star, 
  Eye, 
  GitBranch, 
  Code, 
  Clock,
  Lock,
  ExternalLink
} from 'lucide-react'
import Card, { CardContent } from './ui/Card'
import Badge from './ui/Badge'
import { formatRelativeTime, getLanguageColor, truncateText } from '../lib/utils'

const RepoCard = ({ repo }) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/repo/${repo.owner.login}/${repo.name}`}>
        <Card className="h-full hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-gray-300">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Github className="h-4 w-4 text-gray-600" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                    {repo.name}
                  </h3>
                  <p className="text-sm text-gray-500 truncate">
                    {repo.owner.login}
                  </p>
                </div>
              </div>
              {repo.private && (
                <Badge variant="warning" size="sm">
                  <Lock className="h-3 w-3 mr-1" />
                  Private
                </Badge>
              )}
            </div>

            {repo.description && (
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {truncateText(repo.description, 120)}
              </p>
            )}

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-gray-500">
                  <Star className="h-4 w-4" />
                  <span className="font-medium">{repo.stargazers_count}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500">
                  <GitBranch className="h-4 w-4" />
                  <span className="font-medium">{repo.forks_count}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500">
                  <Eye className="h-4 w-4" />
                  <span className="font-medium">{repo.watchers_count}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {repo.language && (
                  <div className="flex items-center space-x-1">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getLanguageColor(repo.language) }}
                    />
                    <span className="text-xs text-gray-500 font-medium">{repo.language}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                <Clock className="h-3 w-3" />
                <span>Updated {formatRelativeTime(repo.updated_at)}</span>
              </div>
              <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}

export default RepoCard
