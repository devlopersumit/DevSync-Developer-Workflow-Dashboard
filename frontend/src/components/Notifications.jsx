import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  X, 
  Github, 
  Zap, 
  GitBranch, 
  CheckCircle, 
  AlertTriangle,
  ExternalLink
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from './ui/Button'
import Card, { CardContent } from './ui/Card'
import Badge from './ui/Badge'

const Notifications = () => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (user?.githubId) {
      // Initialize with some sample notifications
      const initialNotifications = [
        {
          id: 1,
          type: 'github',
          title: 'Welcome to Synclly!',
          message: 'Your GitHub account is now connected. Start exploring your repositories!',
          time: new Date(),
          unread: true,
          icon: Github,
          color: 'blue'
        },
        {
          id: 2,
          type: 'vercel',
          title: 'Deployment Ready',
          message: 'Connect your Vercel account to see deployment status',
          time: new Date(),
          unread: true,
          icon: Zap,
          color: 'green'
        }
      ]
      
      setNotifications(initialNotifications)

      // Simulate real-time notifications every 2 minutes
      const interval = setInterval(() => {
        const randomNotifications = [
          {
            id: Date.now(),
            type: 'github',
            title: 'Repository Activity',
            message: 'New commits detected in your repositories',
            time: new Date(),
            unread: true,
            icon: GitBranch,
            color: 'blue'
          },
          {
            id: Date.now() + 1,
            type: 'vercel',
            title: 'Deployment Status',
            message: 'Your latest deployment is now live',
            time: new Date(),
            unread: true,
            icon: CheckCircle,
            color: 'green'
          }
        ]
        
        // Only add notifications occasionally
        if (Math.random() > 0.7) {
          setNotifications(prev => [...randomNotifications, ...prev].slice(0, 10))
        }
      }, 120000) // Update every 2 minutes

      return () => clearInterval(interval)
    }
  }, [user])

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, unread: false }
          : notification
      )
    )
  }

  const clearAll = () => {
    setNotifications([])
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'github':
        return Github
      case 'vercel':
        return Zap
      default:
        return Bell
    }
  }

  const getNotificationColor = (color) => {
    switch (color) {
      case 'blue':
        return 'text-blue-500'
      case 'green':
        return 'text-green-500'
      case 'purple':
        return 'text-purple-500'
      default:
        return 'text-gray-500'
    }
  }

  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        className="p-2 relative"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <Badge 
            variant="danger" 
            size="sm" 
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 animate-pulse"
          >
            {unreadCount}
          </Badge>
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-80 max-h-96 overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50"
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                <div className="flex items-center space-x-2">
                  {unreadCount > 0 && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={clearAll}
                      className="text-xs"
                    >
                      Clear All
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No notifications yet</p>
                </div>
              ) : (
                notifications.map((notification) => {
                  const Icon = getNotificationIcon(notification.type)
                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer ${
                        notification.unread ? 'bg-blue-50 dark:bg-blue-900' : ''
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`flex-shrink-0 ${getNotificationColor(notification.color)}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                              {notification.title}
                            </h4>
                            {notification.unread && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                            {new Date(notification.time).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })
              )}
            </div>

            {notifications.length > 0 && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    // Navigate to full notifications page
                    console.log('View all notifications')
                  }}
                >
                  View All Notifications
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Notifications
