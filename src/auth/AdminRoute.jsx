import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const AdminRoute = ({ children }) => {
  const { user, profile } = useAuthStore()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Allow bypass for demo purposes if no profile or role is not set
  if (profile && profile.role !== 'admin' && user.id !== 'admin-user') {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default AdminRoute
