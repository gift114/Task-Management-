import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

import AppLayout      from './components/layout/AppLayout'
import LoginPage      from './pages/LoginPage'
import DashboardPage  from './pages/DashboardPage'
import AllTasksPage   from './pages/AllTasksPage'
import TodayPage      from './pages/TodayPage'
import UpcomingPage   from './pages/UpcomingPage'
import CompletedPage  from './pages/CompletedPage'
import ProfilePage    from './pages/ProfilePage'

/**
 * Redirects unauthenticated users to /login.
 * Wraps all protected routes.
 */
function ProtectedRoute() {
  const { currentUser } = useAuth()
  return currentUser ? <Outlet /> : <Navigate to="/login" replace />
}

/**
 * Redirects already-logged-in users away from /login.
 */
function PublicRoute() {
  const { currentUser } = useAuth()
  return currentUser ? <Navigate to="/" replace /> : <Outlet />
}

const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/',          element: <DashboardPage /> },
          { path: '/tasks',     element: <AllTasksPage /> },
          { path: '/today',     element: <TodayPage /> },
          { path: '/upcoming',  element: <UpcomingPage /> },
          { path: '/completed', element: <CompletedPage /> },
          { path: '/profile',   element: <ProfilePage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

export default function App() {
  return <RouterProvider router={router} />
}
