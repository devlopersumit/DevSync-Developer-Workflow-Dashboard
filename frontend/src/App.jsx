import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { AuthProvider } from './context/AuthContext'
import { DarkModeProvider } from './hooks/useDarkMode.jsx'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import RepoDetail from './pages/RepoDetail'
import ProfilePage from './pages/Profile'
import SettingsPage from './pages/Settings'
import Repositories from './pages/Repositories'
import PullRequests from './pages/PullRequests'
import Deployments from './pages/Deployments'
import ProtectedRoute from './components/ProtectedRoute'

/**
 * Main App Component
 * Provides context providers and routing for the Synclly application
 */
function App() {
  return (
        <DarkModeProvider>
          <AuthProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Navbar />
                <main>
                  <Dashboard />
                </main>
              </ProtectedRoute>
            } />
            <Route path="/repo/:owner/:repo" element={
              <ProtectedRoute>
                <Navbar />
                <main>
                  <RepoDetail />
                </main>
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Navbar />
                <main>
                  <ProfilePage />
                </main>
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute>
                <Navbar />
                <main>
                  <SettingsPage />
                </main>
              </ProtectedRoute>
            } />
            <Route path="/repositories" element={
              <ProtectedRoute>
                <Navbar />
                <main>
                  <Repositories />
                </main>
              </ProtectedRoute>
            } />
            <Route path="/pull-requests" element={
              <ProtectedRoute>
                <Navbar />
                <main>
                  <PullRequests />
                </main>
              </ProtectedRoute>
            } />
            <Route path="/deployments" element={
              <ProtectedRoute>
                <Navbar />
                <main>
                  <Deployments />
                </main>
              </ProtectedRoute>
            } />
          </Routes>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          <SpeedInsights />
        </div>
      </AuthProvider>
    </DarkModeProvider>
  )
}

export default App
