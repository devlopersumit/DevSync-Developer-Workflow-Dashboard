import { motion } from 'framer-motion'
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  ExternalLink, 
  Zap, 
  AlertCircle,
  RefreshCw
} from 'lucide-react'
import { formatRelativeTime } from '../lib/utils'
import Badge from './ui/Badge'
import Card, { CardContent, CardHeader, CardTitle } from './ui/Card'

const DeploymentStatus = ({ status, repoName, repoOwner }) => {
  if (!status) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-gray-500" />
            <span>Deployment Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4">
            <AlertCircle className="mx-auto h-8 w-8 text-gray-400 mb-2" />
            <p className="text-gray-500">No deployment information available</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getStatusIcon = (state) => {
    switch (state) {
      case 'ready':
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'error':
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'building':
      case 'queued':
        return <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-gray-500" />
      default:
        return <Clock className="h-5 w-5 text-yellow-500" />
    }
  }

  const getStatusBadge = (state) => {
    switch (state) {
      case 'ready':
      case 'success':
        return <Badge variant="success">Deployed</Badge>
      case 'error':
      case 'failed':
        return <Badge variant="danger">Failed</Badge>
      case 'building':
        return <Badge variant="info">Building</Badge>
      case 'queued':
        return <Badge variant="warning">Queued</Badge>
      case 'cancelled':
        return <Badge variant="secondary">Cancelled</Badge>
      default:
        return <Badge variant="secondary">{state}</Badge>
    }
  }

  const getStatusColor = (state) => {
    switch (state) {
      case 'ready':
      case 'success':
        return 'border-green-200 bg-green-50'
      case 'error':
      case 'failed':
        return 'border-red-200 bg-red-50'
      case 'building':
        return 'border-blue-200 bg-blue-50'
      case 'queued':
        return 'border-yellow-200 bg-yellow-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  return (
    <Card className={`border-l-4 ${getStatusColor(status.state)}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-blue-600" />
            <span>Deployment Status</span>
          </CardTitle>
          {getStatusBadge(status.state)}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            {getStatusIcon(status.state)}
            <div>
              <h4 className="font-medium text-gray-900">
                {status.name || `${repoOwner}/${repoName}`}
              </h4>
              <p className="text-sm text-gray-600">
                {status.state === 'ready' ? 'Successfully deployed' : 
                 status.state === 'error' ? 'Deployment failed' :
                 status.state === 'building' ? 'Building in progress' :
                 status.state === 'queued' ? 'Waiting in queue' :
                 'Deployment status unknown'}
              </p>
            </div>
          </div>

          {status.url && (
            <div className="flex items-center space-x-2">
              <ExternalLink className="h-4 w-4 text-gray-400" />
              <a
                href={status.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View Deployment
              </a>
            </div>
          )}

          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>
                {status.createdAt ? formatRelativeTime(status.createdAt) : 'Unknown time'}
              </span>
            </div>
            {status.commit && (
              <span className="font-mono text-xs">
                {status.commit.substring(0, 7)}
              </span>
            )}
          </div>

          {status.error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800 font-medium">Deployment Error:</p>
              <p className="text-sm text-red-700 mt-1">{status.error}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default DeploymentStatus