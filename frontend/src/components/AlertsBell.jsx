import { useState } from 'react'
import { Bell, X, AlertCircle, CheckCircle, GitCommit, GitPullRequest } from 'lucide-react'

const AlertsBell = () => {
  const [isOpen, setIsOpen] = useState(false)
  
  // Mock alerts data - in a real app, this would come from the API
  const alerts = [
    {
      id: 1,
      type: 'deployment_failed',
      title: 'Deployment Failed',
      message: 'Build failed for my-app on Vercel',
      severity: 'high',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false
    },
    {
      id: 2,
      type: 'pr_merged',
      title: 'Pull Request Merged',
      message: 'PR #42 "Add new feature" was merged',
      severity: 'low',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      read: false
    },
    {
      id: 3,
      type: 'commit_pushed',
      title: 'New Commit',
      message: 'New commit pushed to main branch',
      severity: 'low',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      read: true
    }
  ]

  const unreadCount = alerts.filter(alert => !alert.read).length

  const getAlertIcon = (type) => {
    switch (type) {
      case 'deployment_failed':
      case 'build_failed':
        return <X className="h-4 w-4 text-red-500" />
      case 'pr_merged':
        return <GitPullRequest className="h-4 w-4 text-green-500" />
      case 'commit_pushed':
        return <GitCommit className="h-4 w-4 text-blue-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'border-red-500 bg-red-500/10'
      case 'high':
        return 'border-red-400 bg-red-400/10'
      case 'medium':
        return 'border-yellow-500 bg-yellow-500/10'
      case 'low':
        return 'border-blue-500 bg-blue-500/10'
      default:
        return 'border-gray-500 bg-gray-500/10'
    }
  }

  const formatTimestamp = (timestamp) => {
    const now = new Date()
    const diffTime = Math.abs(now - timestamp)
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return timestamp.toLocaleDateString()
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 transition-colors relative"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-medium">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 w-80 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50">
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Notifications</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {alerts.length === 0 ? (
                <div className="p-6 text-center">
                  <Bell className="mx-auto h-8 w-8 text-gray-600 mb-2" />
                  <p className="text-gray-400">No notifications</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-700">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 hover:bg-gray-750 transition-colors ${
                        !alert.read ? 'bg-gray-750/50' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                          {getAlertIcon(alert.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-white mb-1">
                                {alert.title}
                              </h4>
                              <p className="text-sm text-gray-400 mb-2">
                                {alert.message}
                              </p>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-gray-500">
                                  {formatTimestamp(alert.timestamp)}
                                </span>
                                {!alert.read && (
                                  <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {alerts.length > 0 && (
              <div className="p-4 border-t border-gray-700">
                <button className="w-full text-sm text-primary-400 hover:text-primary-300 transition-colors">
                  Mark all as read
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default AlertsBell
