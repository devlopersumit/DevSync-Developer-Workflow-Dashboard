import { createContext, useContext, useReducer, useEffect } from 'react'
import { apiClient } from '../lib/api'

const AuthContext = createContext()

/**
 * Initial state for authentication context
 */
const initialState = {
  user: null,
  userStats: null,
  token: null,
  loading: true,
  error: null
}

/**
 * Authentication reducer for managing auth state
 */
const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_USER':
      return { ...state, user: action.payload, loading: false, error: null }
    case 'SET_USER_STATS':
      return { ...state, userStats: action.payload }
    case 'SET_TOKEN':
      return { ...state, token: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'LOGOUT':
      return { ...state, user: null, userStats: null, token: null, loading: false, error: null }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Check for token in URL params (from OAuth callback) or localStorage
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const token = urlParams.get('token')
    
    if (token) {
      localStorage.setItem('token', token)
      dispatch({ type: 'SET_TOKEN', payload: token })
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname)
    } else {
      // Check localStorage for existing token (for email/password login)
      const savedToken = localStorage.getItem('token')
      if (savedToken) {
        dispatch({ type: 'SET_TOKEN', payload: savedToken })
      } else {
        // No token found, set loading to false
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    }
  }, [])

  // Fetch user data when token is available
  useEffect(() => {
    if (state.token && !state.user) {
      fetchUser()
    } else if (!state.token) {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [state.token])

  const fetchUser = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const userData = await apiClient.getCurrentUser()
      const userStats = await apiClient.getUserStats()
      
      dispatch({ type: 'SET_USER', payload: userData })
      dispatch({ type: 'SET_USER_STATS', payload: userStats })
    } catch (error) {
      console.error('Auth error:', error)
      dispatch({ type: 'SET_ERROR', payload: 'Failed to authenticate' })
      logout()
    }
  }

  const login = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'https://syncly-backend-uh17.onrender.com'}/auth/github`
  }

  const loginWithEmail = async (credentials) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await apiClient.login(credentials)
      
      // Store token and update state
      localStorage.setItem('token', response.token)
      dispatch({ type: 'SET_TOKEN', payload: response.token })
      
      // Fetch user data
      await fetchUser()
      
      return response
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Login failed' })
      throw error
    }
  }

  const signupWithEmail = async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await apiClient.signup(userData)
      
      // Store token and update state
      localStorage.setItem('token', response.token)
      dispatch({ type: 'SET_TOKEN', payload: response.token })
      
      // Fetch user data
      await fetchUser()
      
      return response
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message || 'Signup failed' })
      throw error
    }
  }

  const logout = async () => {
    try {
      if (state.token) {
        await apiClient.logout()
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('token')
      dispatch({ type: 'LOGOUT' })
      // Redirect to landing page immediately
      window.location.href = '/'
    }
  }

  const updatePreferences = async (preferences) => {
    try {
      const updatedUser = await apiClient.updatePreferences(preferences)
      dispatch({ type: 'UPDATE_USER', payload: updatedUser })
      return updatedUser
    } catch (error) {
      console.error('Update preferences error:', error)
      throw error
    }
  }

  const updateProfile = async (profile) => {
    try {
      const updatedUser = await apiClient.updateProfile(profile)
      dispatch({ type: 'UPDATE_USER', payload: updatedUser })
      return updatedUser
    } catch (error) {
      console.error('Update profile error:', error)
      throw error
    }
  }

  const refreshUserData = async () => {
    try {
      const userData = await apiClient.getCurrentUser()
      const userStats = await apiClient.getUserStats()
      
      dispatch({ type: 'SET_USER', payload: userData })
      dispatch({ type: 'SET_USER_STATS', payload: userStats })
    } catch (error) {
      console.error('Refresh user data error:', error)
    }
  }

  const value = {
    ...state,
    login,
    loginWithEmail,
    signupWithEmail,
    logout,
    updatePreferences,
    updateProfile,
    refreshUserData,
    isAuthenticated: !!state.user && !!state.token
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}