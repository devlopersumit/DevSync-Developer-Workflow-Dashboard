import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Github, 
  Code, 
  GitBranch, 
  Zap, 
  Shield, 
  BarChart3,
  Clock,
  Users
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const Login = () => {
  const { isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, navigate])

  const handleLogin = () => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000'
    window.location.href = `${apiUrl}/auth/github`
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" text="Loading..." />
      </div>
    )
  }

  const features = [
    {
      icon: Code,
      title: 'Repository Management',
      description: 'View and manage all your GitHub repositories with detailed insights'
    },
    {
      icon: GitBranch,
      title: 'Commit Tracking',
      description: 'Monitor commits and pull requests in real-time with visual timelines'
    },
    {
      icon: Zap,
      title: 'Deployment Status',
      description: 'Track Vercel deployments and build statuses across all projects'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Get insights into your development activity and productivity metrics'
    },
    {
      icon: Shield,
      title: 'Secure Authentication',
      description: 'OAuth integration with GitHub for secure and seamless access'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share insights and collaborate with your development team'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="flex min-h-screen">
        {/* Left side - Hero section */}
        <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-xl">
                <Github className="h-7 w-7 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">DevSync</span>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              Your Developer Workflow
              <span className="text-blue-600"> Dashboard</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Streamline your development process with a unified view of your GitHub repositories, 
              commits, pull requests, and deployment statuses. Built for developers, by developers.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.slice(0, 4).map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Icon className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{feature.title}</h3>
                      <p className="text-xs text-gray-600 mt-1">{feature.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Right side - Login form */}
        <div className="flex-1 flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-md"
          >
            <div className="text-center mb-8">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mx-auto mb-4">
                <Github className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome to DevSync</h2>
              <p className="text-gray-600 mt-2">Sign in to access your developer dashboard</p>
            </div>

            <Card className="shadow-xl border-0">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg">Connect Your GitHub Account</CardTitle>
                <CardDescription>
                  Access your repositories, commits, pull requests, and deployment statuses in one place
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Button
                  onClick={handleLogin}
                  className="w-full h-12 text-base font-medium"
                  size="lg"
                >
                  <Github className="h-5 w-5 mr-3" />
                  Continue with GitHub
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Secure OAuth Authentication</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>Your data is secure and encrypted</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <Clock className="h-4 w-4 text-blue-500 flex-shrink-0" />
                    <span>Real-time updates and notifications</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <Users className="h-4 w-4 text-purple-500 flex-shrink-0" />
                    <span>Team collaboration features</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500">
                By continuing, you agree to our{' '}
                <a href="#" className="text-blue-600 hover:text-blue-500">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-blue-600 hover:text-blue-500">Privacy Policy</a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Login
