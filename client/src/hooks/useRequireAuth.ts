import { useEffect } from 'react'
import { useLocation } from 'wouter'
import { useAuth } from './useAuth'
import type { UserRole } from '@shared/types'

export function useRequireAuth(requiredRole?: UserRole | UserRole[]) {
  const { user, isLoading, isAuthenticated, role } = useAuth()
  const [, setLocation] = useLocation()

  useEffect(() => {
    if (isLoading) return

    if (!isAuthenticated) {
      setLocation('/login')
      return
    }

    if (requiredRole) {
      const allowed = Array.isArray(requiredRole) ? requiredRole : [requiredRole]

      // superadmin passes all role checks
      if (role === 'superadmin') return

      // staff passes staff checks
      if (allowed.includes('staff') && role === 'staff') return

      if (!allowed.includes(role as UserRole)) {
        setLocation('/dashboard')
      }
    }
  }, [isLoading, isAuthenticated, role, requiredRole, setLocation])

  return { user, isLoading }
}
