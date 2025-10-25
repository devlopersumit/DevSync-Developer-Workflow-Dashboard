import { useAuth } from '../context/AuthContext'
import { Navigate, useLocation } from 'react-router-dom'
import LoadingSpinner from './ui/LoadingSpinner'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()
  
  // Check if there's a token in the URL (from OAuth redirect)
  const urlParams = new URLSearchParams(location.search)
  const hasToken = urlParams.has('token') || localStorage.getItem('token')

  // Show loading if authenticating or if there's a token being processed
  if (loading || (hasToken && !isAuthenticated)) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <LoadingSpinner size="lg" text="Authenticating..." />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
