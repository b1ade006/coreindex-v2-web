import { useState, useCallback } from 'react'

export function useAuth () {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<'buyer' | 'provider'>('buyer')
  const [isProviderVerified, setIsProviderVerified] = useState(false)

  const handleLogin = useCallback((role: 'buyer' | 'provider' = 'buyer') => {
    setIsLoggedIn(true)
    setUserRole(role)
  }, [])

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false)
    setUserRole('buyer')
    setIsProviderVerified(false)
  }, [])

  const verifyProvider = useCallback(() => {
    setIsProviderVerified(true)
  }, [])

  return {
    isLoggedIn,
    userRole,
    isProviderVerified,
    setIsLoggedIn,
    setUserRole,
    setIsProviderVerified,
    handleLogin,
    handleLogout,
    verifyProvider
  }
}
