import { useState, useCallback } from 'react'
import { Provider } from '../types'
import { MOCK_PROVIDERS } from '../constants'

export function useShortlist () {
  const [shortlist, setShortlist] = useState<Provider[]>(MOCK_PROVIDERS.slice(0, 2))

  const toggleShortlist = useCallback((provider: Provider) => {
    const isAlreadyShortlisted = shortlist.some(p => p.id === provider.id)
    if (isAlreadyShortlisted) {
      setShortlist(prev => prev.filter(p => p.id !== provider.id))
    } else {
      setShortlist(prev => [...prev, provider])
    }
  }, [shortlist])

  const removeFromShortlist = useCallback((id: string) => {
    setShortlist(prev => prev.filter(p => p.id !== id))
  }, [])

  const isShortlisted = useCallback((providerId: string) => {
    return shortlist.some(p => p.id === providerId)
  }, [shortlist])

  return {
    shortlist,
    setShortlist,
    toggleShortlist,
    removeFromShortlist,
    isShortlisted
  }
}
