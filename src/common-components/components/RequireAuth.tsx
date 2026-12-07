import { Navigate, Outlet } from 'react-router-dom'
import type { User } from '../state/AuthContextStore'

export default function RequireAuth({ user }: { user: User | null }) {
  return user ? <Outlet /> : <Navigate to="/login" replace />
}
