import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Github, 
  Star, 
  ArrowRight, 
  CheckCircle, 
  Play,
  Code,
  GitBranch,
  Zap,
  Shield,
  BarChart3,
  Clock,
  Users,
  GitCommit,
  TrendingUp,
  Activity,
  Globe,
  Smartphone,
  Monitor
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import LandingNav from '../components/LandingNav'

const Landing = () => {
  const { isAuthenticated } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const features = [
    {
      icon: Code,
      title: 'Repository Management',
      description: 'View and manage all your GitHub repositories with detailed insights and analytics',
      color: 'blue'
    },
    {
      icon: GitBranch,
      title: 'Commit Tracking',
      description: 'Monitor commits and pull requests in real-time with visual timelines and progress tracking',
      color: 'green'
    },
    {
      icon: Zap,
      title: 'Deployment Status',
      description: 'Track Vercel deployments and build statuses across all your projects with instant notifications',
      color: 'purple'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Get comprehensive insights into your development activity and team productivity metrics',
      color: 'orange'
    },
    {
      icon: Shield,
      title: 'Secure Authentication',
      description: 'OAuth integration with GitHub for secure and seamless access to your development data',
      color: 'red'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share insights and collaborate with your development team through comprehensive project dashboards',
      color: 'indigo'
    }
  ]

  const problems = [
    {
      icon: GitBranch,
      title: 'Scattered Development Tools',
      description: 'Your GitHub repos, Vercel deployments, and analytics are spread across multiple platforms, making it hard to get a complete picture of your projects.',
      color: 'red'
    },
    {
      icon: Clock,
      title: 'Time-Consuming Monitoring',
      description: 'Constantly switching between GitHub, Vercel, and other tools to check deployment status, commits, and pull requests wastes valuable development time.',
      color: 'yellow'
    },
    {
      icon: BarChart3,
      title: 'Lack of Development Insights',
      description: 'No unified view of your development activity, making it difficult to track productivity, identify bottlenecks, and measure team performance.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Poor Team Collaboration',
      description: 'Team members work in silos without visibility into each other\'s progress, leading to miscommunication and duplicated efforts.',
      color: 'green'
    }
  ]

  const solutions = [
    {
      icon: Github,
      title: 'Unified Dashboard',
      description: 'All your GitHub repositories, commits, and pull requests in one clean, organized interface.',
      color: 'blue'
    },
    {
      icon: Zap,
      title: 'Real-time Deployment Tracking',
      description: 'Monitor Vercel deployments and build statuses with instant notifications and alerts.',
      color: 'green'
    },
    {
      icon: BarChart3,
      title: 'Development Analytics',
      description: 'Get insights into your coding patterns, productivity metrics, and project health.',
      color: 'purple'
    },
    {
      icon: Shield,
      title: 'Team Visibility',
      description: 'Share progress with your team and stakeholders through comprehensive project dashboards.',
      color: 'indigo'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Senior Developer at TechCorp',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: 'Syncly has completely transformed how we manage our development workflow. The unified dashboard saves us hours every week.'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Engineering Lead at StartupXYZ',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: 'Finally, a tool that brings everything together. Our team productivity has increased by 40% since using Syncly.'
    },
    {
      name: 'Emily Watson',
      role: 'Full-Stack Developer',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: 'The deployment tracking feature is a game-changer. I can see the status of all my projects at a glance.'
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Navigation */}
      <LandingNav />

      {/* Hero Section */}
      <section className="relative bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 leading-tight">
                Syncly is a purpose-built tool for
                <span className="text-blue-600 dark:text-blue-400 block sm:inline"> developer workflows</span>
              </h1>
              
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
                Meet the system for modern development. Streamline repositories, commits, 
                and deployment tracking.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12 sm:mb-16"
            >
              {isAuthenticated ? (
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[48px] touch-manipulation" 
                  onClick={() => window.location.href = '/dashboard'}
                >
                  Open Dashboard
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <>
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[48px] touch-manipulation" 
                    onClick={() => window.location.href = '/signup'}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Get Started
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-base font-semibold border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[48px] touch-manipulation" 
                    onClick={() => window.location.href = '/login'}
                  >
                    Sign In
                  </Button>
                </>
              )}
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-12 sm:mb-16"
            >
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4 sm:mb-6">
                Powering the world's best development teams.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-8 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500" />
                  <span>Free forever</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500" />
                  <span>No setup required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500" />
                  <span>Open source</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* Features Section */}
      <section id="features" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden transition-colors duration-300">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 sm:px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-xs sm:text-sm font-medium mb-6 sm:mb-8"
            >
              <Star className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              Built for Excellence
            </motion.div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 leading-tight px-4 sm:px-0">
              Made for modern
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent block sm:inline"> development teams</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
              Syncly is shaped by the practices and principles that distinguish world-class 
              development teams from the rest: relentless focus, fast execution, and a commitment to quality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="relative">
                    {/* Hover Effect Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Main Card */}
                    <div className="relative bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-700 group-hover:border-blue-200 dark:group-hover:border-blue-500">
                      {/* Icon Container with Gradient */}
                      <div className="relative mb-4 sm:mb-6">
                        <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-${feature.color}-100 to-${feature.color}-200 dark:from-${feature.color}-900 dark:to-${feature.color}-800 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`h-8 w-8 sm:h-10 sm:w-10 text-${feature.color}-600 dark:text-${feature.color}-400`} />
                        </div>
                        {/* Glow Effect */}
                        <div className={`absolute inset-0 w-16 h-16 sm:w-20 sm:h-20 bg-${feature.color}-200 dark:bg-${feature.color}-800 rounded-xl sm:rounded-2xl mx-auto blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                      </div>
                      
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3 text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed text-center group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                        {feature.description}
                      </p>
                      
                      {/* Decorative Elements */}
                      <div className="absolute top-4 right-4 w-2 h-2 bg-blue-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute bottom-4 left-4 w-1 h-1 bg-purple-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12 sm:mt-16 md:mt-20"
          >
            <div className="inline-flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 bg-white rounded-xl sm:rounded-2xl px-6 sm:px-8 py-3 sm:py-4 shadow-lg border border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm font-medium text-gray-600">Trusted by 10,000+ developers</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-gray-200"></div>
              <div className="flex items-center space-x-2">
                <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400" />
                <span className="text-xs sm:text-sm font-medium text-gray-600">4.9/5 rating</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-red-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 px-4 sm:px-0">
              The Problems We're Solving
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-4 sm:px-0">
              Developers waste hours every day switching between tools and platforms. 
              Here's what we're fixing:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {problems.map((problem, index) => {
              const Icon = problem.icon
              return (
                <motion.div
                  key={problem.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-l-4 border-red-500 dark:border-red-400 bg-white dark:bg-gray-900">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-${problem.color}-100 dark:bg-${problem.color}-900 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`h-5 w-5 sm:h-6 sm:w-6 text-${problem.color}-600 dark:text-${problem.color}-400`} />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-1 sm:mb-2">{problem.title}</h3>
                          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">{problem.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-green-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4 px-4 sm:px-0">
              How Syncly Solves These Problems
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-4 sm:px-0">
              One unified dashboard that brings everything together, 
              saving you time and giving you complete visibility.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-l-4 border-green-500 dark:border-green-400 bg-white dark:bg-gray-800">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-${solution.color}-100 dark:bg-${solution.color}-900 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`h-5 w-5 sm:h-6 sm:w-6 text-${solution.color}-600 dark:text-${solution.color}-400`} />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-1 sm:mb-2">{solution.title}</h3>
                          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">{solution.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 px-4 sm:px-0">
              Plan the present. Build the future.
            </h2>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-8 sm:mb-10 max-w-2xl mx-auto px-4 sm:px-0">
              Join thousands of developers who are already using Syncly to manage their projects more efficiently.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              {isAuthenticated ? (
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[48px] touch-manipulation" 
                  onClick={() => window.location.href = '/dashboard'}
                >
                  Open Dashboard
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <>
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[48px] touch-manipulation" 
                    onClick={() => window.location.href = '/signup'}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Get Started
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-base font-semibold border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center min-h-[48px] touch-manipulation" 
                    onClick={() => window.location.href = '/login'}
                  >
                    Sign In
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-col items-center text-center">
            {/* Logo and Description */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-lg sm:rounded-xl">
                  <Github className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <span className="text-xl sm:text-2xl font-bold">Syncly</span>
              </div>
              <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base md:text-lg max-w-2xl px-4 sm:px-0">
                The unified development dashboard for modern teams.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 sm:space-x-6 mb-6 sm:mb-8">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 group"
              >
                <Github className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover:text-white" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors duration-300 group"
              >
                <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors duration-300 group"
              >
                <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="https://discord.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors duration-300 group"
              >
                <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </a>
            </div>

            {/* Built by, Built for Message */}
            <div className="mb-6 sm:mb-8">
              <p className="text-gray-400 dark:text-gray-500 text-xs sm:text-sm">
                <span className="text-blue-400 font-medium">Built by developers</span>, 
                <span className="text-gray-300 dark:text-gray-400"> for developers</span>
              </p>
              <p className="text-gray-500 dark:text-gray-600 text-xs mt-1">
                Crafted with ❤️ for the developer community
              </p>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 dark:border-gray-700 pt-4 sm:pt-6 w-full">
              <p className="text-gray-400 dark:text-gray-500 text-xs sm:text-sm">
                &copy; 2024 Syncly. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing