import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { DarkModeProvider } from './hooks/useDarkMode.jsx'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import RepoDetail from './pages/RepoDetail'

/**
 * Main App Component
 * Provides context providers and routing for the DevSync application
 */
function App() {
  return (
    <DarkModeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={
              <>
                <Navbar />
                <main>
                  <Dashboard />
                </main>
              </>
            } />
            <Route path="/repo/:owner/:repo" element={
              <>
                <Navbar />
                <main>
                  <RepoDetail />
                </main>
              </>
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
        </div>
      </AuthProvider>
    </DarkModeProvider>
  )
}

export default App
