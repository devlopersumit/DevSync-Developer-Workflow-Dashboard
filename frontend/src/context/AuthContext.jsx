import { createContext, useContext, useReducer, useEffect } from 'react'
import { api } from '../lib/api'

const AuthContext = createContext()

/**
 * Initial state for authentication context
 */
const initialState = {
  user: null,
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
    case 'SET_TOKEN':
      return { ...state, token: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'LOGOUT':
      return { ...state, user: null, token: null, loading: false, error: null }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Check for token in URL params (from OAuth callback)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const token = urlParams.get('token')
    
    if (token) {
      localStorage.setItem('token', token)
      dispatch({ type: 'SET_TOKEN', payload: token })
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname)
    } else {
      const savedToken = localStorage.getItem('token')
      if (savedToken) {
        dispatch({ type: 'SET_TOKEN', payload: savedToken })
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
      const response = await api.get('/auth/me')
      dispatch({ type: 'SET_USER', payload: response.data })
    } catch (error) {
      console.error('Auth error:', error)
      dispatch({ type: 'SET_ERROR', payload: 'Failed to authenticate' })
      logout()
    }
  }

  const login = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/github`
  }

  const logout = async () => {
    try {
      if (state.token) {
        await api.post('/auth/logout')
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('token')
      dispatch({ type: 'LOGOUT' })
    }
  }

  const updatePreferences = async (preferences) => {
    try {
      const response = await api.put('/auth/preferences', preferences)
      dispatch({ type: 'UPDATE_USER', payload: response.data })
      return response.data
    } catch (error) {
      console.error('Update preferences error:', error)
      throw error
    }
  }

  const value = {
    ...state,
    login,
    logout,
    updatePreferences,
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
