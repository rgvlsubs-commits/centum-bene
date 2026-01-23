import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useApp } from './context/AppContext'

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Rankings from './pages/Rankings'
import DailyCheckIn from './pages/DailyCheckIn'
import WeeklyCheckIn from './pages/WeeklyCheckIn'
import CreateGroup from './pages/CreateGroup'
import JoinGroup from './pages/JoinGroup'
import GroupDashboard from './pages/GroupDashboard'
import HowScoringWorks from './pages/HowScoringWorks'
import Science from './pages/Science'
import Trends from './pages/Trends'
import MyTrends from './pages/MyTrends'

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useApp()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="animate-pulse text-dark-400">Loading...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

// Public Route wrapper (redirect to app if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, hasGroup, isTracking, isLoading } = useApp()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="animate-pulse text-dark-400">Loading...</div>
      </div>
    )
  }

  if (isAuthenticated) {
    // If authenticated but no group, go to create/join flow
    if (!hasGroup) {
      return <Navigate to="/create-group" replace />
    }
    // If authenticated with group but not tracking, go to group dashboard
    if (!isTracking) {
      return <Navigate to="/group" replace />
    }
    // If authenticated with group and tracking, go to rankings
    return <Navigate to="/rankings" replace />
  }

  return children
}

function App() {
  return (
    <div className="min-h-screen bg-dark-950 relative">
      <ScrollToTop />

      {/* Background design elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Top ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-amber-500/[0.07] rounded-full blur-[150px]" />
        {/* Side accents for wider screens */}
        <div className="hidden lg:block absolute top-1/4 -left-32 w-64 h-96 bg-amber-500/[0.03] rounded-full blur-[100px]" />
        <div className="hidden lg:block absolute top-1/2 -right-32 w-64 h-96 bg-amber-500/[0.03] rounded-full blur-[100px]" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      {/* Main content container - responsive width */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Routes>
          {/* Public routes */}
          <Route
            path="/"
            element={
              <PublicRoute>
                <Landing />
              </PublicRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <SignUp />
              </PublicRoute>
            }
          />

          {/* Demo routes - accessible without auth */}
          <Route
            path="/demo"
            element={<Rankings isDemo />}
          />
          <Route
            path="/demo/trends"
            element={<Trends isDemo />}
          />
          <Route
            path="/demo/my-trends"
            element={<MyTrends isDemo />}
          />
          <Route
            path="/demo/daily-check-in"
            element={<DailyCheckIn isDemo />}
          />

          {/* Protected routes */}
          <Route
            path="/rankings"
            element={
              <ProtectedRoute>
                <Rankings />
              </ProtectedRoute>
            }
          />
        <Route
          path="/daily-check-in"
          element={
            <ProtectedRoute>
              <DailyCheckIn />
            </ProtectedRoute>
          }
        />
        <Route
          path="/weekly-check-in"
          element={
            <ProtectedRoute>
              <WeeklyCheckIn />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-group"
          element={
            <ProtectedRoute>
              <CreateGroup />
            </ProtectedRoute>
          }
        />
        <Route
          path="/join-group"
          element={
            <ProtectedRoute>
              <JoinGroup />
            </ProtectedRoute>
          }
        />
        <Route
          path="/group"
          element={
            <ProtectedRoute>
              <GroupDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/how-scoring-works"
          element={<HowScoringWorks />}
        />
        <Route
          path="/trends"
          element={
            <ProtectedRoute>
              <Trends />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-trends"
          element={
            <ProtectedRoute>
              <MyTrends />
            </ProtectedRoute>
          }
        />
        {/* Science is public - educational content */}
        <Route
          path="/science"
          element={<Science />}
        />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </div>
    </div>
  )
}

export default App
