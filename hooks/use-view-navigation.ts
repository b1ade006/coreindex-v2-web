import { useState, useCallback } from 'react'
import { Provider, Industry, UseCase } from '../types'

type ViewType = 'home' | 'results' | 'provider' | 'get-listed' | 'methodology' | 'reviews' | 'account' | 'provider-account' | 'rankings' | 'payment' | 'industries-landing' | 'capabilities-landing' | 'case-studies-landing' | 'case-study-detail' | 'providers-landing' | 'advertising-landing' | 'claim-profile' | 'neural-matching' | 'neural-matching-results' | 'cms' | 'provider-sponsorship' | 'about-us' | 'newsletter-landing' | 'partner-program' | 'partnership-application' | 'market-research' | 'how-to-hire' | 'project-catalog' | 'talent-scout' | 'safety-security'

export function useViewNavigation () {
  const [view, setView] = useState<ViewType>('home')
  const [selectedProviders, setSelectedProviders] = useState<Provider[]>([])
  const [claimingProvider, setClaimingProvider] = useState<Provider | null>(null)
  const [activeCategory, setActiveCategory] = useState<Industry | UseCase | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [matchingCriteria, setMatchingCriteria] = useState<any>(null)

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const resetNavigation = useCallback(() => {
    setSelectedProviders([])
    setActiveCategory(null)
    setSearchQuery('')
  }, [])

  const navigateToView = useCallback((newView: ViewType, options?: {
    providers?: Provider[]
    category?: Industry | UseCase | null
    query?: string
    criteria?: any
    claimProvider?: Provider | null
  }) => {
    setView(newView)
    if (options?.providers !== undefined) setSelectedProviders(options.providers)
    if (options?.category !== undefined) setActiveCategory(options.category)
    if (options?.query !== undefined) setSearchQuery(options.query)
    if (options?.criteria !== undefined) setMatchingCriteria(options.criteria)
    if (options?.claimProvider !== undefined) setClaimingProvider(options.claimProvider)
    scrollToTop()
  }, [scrollToTop])

  return {
    view,
    selectedProviders,
    claimingProvider,
    activeCategory,
    searchQuery,
    matchingCriteria,
    setView,
    setSelectedProviders,
    setClaimingProvider,
    setActiveCategory,
    setSearchQuery,
    setMatchingCriteria,
    navigateToView,
    resetNavigation,
    scrollToTop
  }
}
