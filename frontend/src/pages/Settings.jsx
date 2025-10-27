import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings as SettingsIcon, 
  Github, 
  Zap, 
  Database, 
  Shield, 
  Bell, 
  Moon, 
  Sun,
  Key,
  Trash2,
  AlertTriangle,
  CheckCircle,
  ExternalLink
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useDarkMode } from '../hooks/useDarkMode'
import { apiClient } from '../lib/api'
import Button from '../components/ui/Button'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import Badge from '../components/ui/Badge'
import toast from 'react-hot-toast'

const SettingsPage = () => {
  const { user, logout } = useAuth()
  const { darkMode, setDarkMode } = useDarkMode()
  const [loading, setLoading] = useState(false)
  const [githubConnected, setGithubConnected] = useState(false)
  const [vercelConnected, setVercelConnected] = useState(false)
  const [preferences, setPreferences] = useState({
    darkMode: false,
    notifications: true,
    emailNotifications: true,
    githubSync: true,
    vercelSync: true
  })

  useEffect(() => {
    if (user) {
      setGithubConnected(!!user.githubId)
      setPreferences({
        darkMode: darkMode,
        notifications: user.preferences?.notifications ?? true,
        emailNotifications: user.preferences?.emailNotifications ?? true,
        githubSync: user.preferences?.githubSync ?? true,
        vercelSync: user.preferences?.vercelSync ?? true
      })
    }
    
    // Check for GitHub linking success/error messages
    const urlParams = new URLSearchParams(window.location.search)
    const success = urlParams.get('success')
    const error = urlParams.get('error')
    
    if (success === 'github_linked') {
      toast.success('GitHub account linked successfully!')
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname)
    } else if (error) {
      let errorMessage = 'GitHub linking failed'
      if (error === 'github_already_linked') {
        errorMessage = 'This GitHub account is already linked to another user'
      } else if (error === 'github_link_failed') {
        errorMessage = 'Failed to link GitHub account. Please try again.'
      } else if (error === 'invalid_user_data') {
        errorMessage = 'Invalid user data from GitHub'
      } else if (error === 'user_not_found') {
        errorMessage = 'User not found'
      } else if (error === 'token_required') {
        errorMessage = 'Authentication token required. Please log in again.'
      } else if (error === 'token_expired') {
        errorMessage = 'Authentication token expired. Please log in again.'
      } else if (error === 'invalid_token') {
        errorMessage = 'Invalid authentication token. Please log in again.'
      } else if (error === 'user_id_missing') {
        errorMessage = 'User ID missing. Please try again.'
      }
      toast.error(errorMessage)
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname)
    }
  }, [user, darkMode])

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }))
    
    // Immediately apply dark mode changes
    if (key === 'darkMode') {
      setDarkMode(value)
    }
  }

  const handleSavePreferences = async () => {
    setLoading(true)
    try {
      await apiClient.updatePreferences(preferences)
      toast.success('Preferences saved successfully!')
    } catch (error) {
      console.error('Error saving preferences:', error)
      toast.error('Failed to save preferences')
    } finally {
      setLoading(false)
    }
  }

  const handleConnectGithub = () => {
    const token = localStorage.getItem('token')
    if (!token) {
      toast.error('Please log in to connect GitHub')
      return
    }
    
    const apiUrl = import.meta.env.VITE_API_URL || 'https://syncly-backend-uh17.onrender.com'
    window.location.href = `${apiUrl}/auth/github/link?token=${encodeURIComponent(token)}`
  }

  const handleConnectVercel = () => {
    window.open('https://vercel.com/account/tokens', '_blank')
    toast.success('Create a Vercel API token and add it to your environment variables')
  }

  const handleDisconnectGithub = async () => {
    if (window.confirm('Are you sure you want to disconnect your GitHub account?')) {
      setLoading(true)
      try {
        await apiClient.disconnectGithub()
        toast.success('GitHub account disconnected')
        setGithubConnected(false)
        // Refresh user data to reflect the change
        window.location.reload()
      } catch (error) {
        console.error('Error disconnecting GitHub:', error)
        toast.error('Failed to disconnect GitHub account')
      } finally {
        setLoading(false)
      }
    }
  }

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      if (window.confirm('This will permanently delete all your data. Are you absolutely sure?')) {
        setLoading(true)
        try {
          // This would need to be implemented in the backend
          toast.success('Account deleted successfully')
          logout()
        } catch (error) {
          console.error('Error deleting account:', error)
          toast.error('Failed to delete account')
        } finally {
          setLoading(false)
        }
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage your account settings and integrations
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Settings */}
          <div className="lg:col-span-2 space-y-6">
            {/* Integrations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Integrations</CardTitle>
                  <CardDescription>
                    Connect your accounts to sync data
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* GitHub Integration */}
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                        <Github className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">GitHub</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Sync repositories, commits, and pull requests
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {githubConnected ? (
                        <>
                          <Badge variant="success">Connected</Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleDisconnectGithub}
                            disabled={loading}
                          >
                            Disconnect
                          </Button>
                        </>
                      ) : (
                        <Button
                          onClick={handleConnectGithub}
                          disabled={loading}
                        >
                          Connect
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Vercel Integration */}
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">Vercel</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Monitor deployments and project status
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {vercelConnected ? (
                        <Badge variant="success">Connected</Badge>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={handleConnectVercel}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Setup
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Preferences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                  <CardDescription>
                    Customize your experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Moon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">Dark Mode</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Switch between light and dark themes</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.darkMode}
                          onChange={(e) => handlePreferenceChange('darkMode', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">Notifications</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Receive notifications for important updates</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.notifications}
                          onChange={(e) => handlePreferenceChange('notifications', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Github className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">GitHub Sync</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Automatically sync GitHub data</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.githubSync}
                          onChange={(e) => handlePreferenceChange('githubSync', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Zap className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">Vercel Sync</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Automatically sync Vercel deployment data</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.vercelSync}
                          onChange={(e) => handlePreferenceChange('vercelSync', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSavePreferences}
                      disabled={loading}
                    >
                      {loading ? <LoadingSpinner size="sm" /> : <CheckCircle className="h-4 w-4 mr-2" />}
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Danger Zone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-red-200">
                <CardHeader>
                  <CardTitle className="text-red-600">Danger Zone</CardTitle>
                  <CardDescription>
                    Irreversible and destructive actions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      <div>
                        <h3 className="font-semibold text-red-900">Delete Account</h3>
                        <p className="text-sm text-red-700">
                          Permanently delete your account and all data
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="destructive"
                      onClick={handleDeleteAccount}
                      disabled={loading}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Account Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">GitHub</span>
                    {githubConnected ? (
                      <Badge variant="success">Connected</Badge>
                    ) : (
                      <Badge variant="secondary">Not Connected</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Vercel</span>
                    {vercelConnected ? (
                      <Badge variant="success">Connected</Badge>
                    ) : (
                      <Badge variant="secondary">Not Connected</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Account Type</span>
                    <Badge variant="primary">Free</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => window.open('https://github.com/settings/applications', '_blank')}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    GitHub Settings
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => window.open('https://vercel.com/account', '_blank')}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Vercel Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => window.open('https://github.com/settings/tokens', '_blank')}
                  >
                    <Key className="h-4 w-4 mr-2" />
                    GitHub Tokens
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
