
import React, { useState, useMemo, useCallback, lazy, Suspense } from 'react'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import CategoryGrid from './components/category-grid/CategoryGrid'
import ProviderCard from './components/provider-card/ProviderCard'
import ReviewFeed from './components/review-feed/ReviewFeed'
import TopRatedSection from './components/top-rated-section/TopRatedSection'
import Footer from './components/footer/Footer'
import LoginModal from './components/login-modal/LoginModal'
import ProviderLoginModal from './components/provider-login-modal/ProviderLoginModal'
import ReviewModal from './components/review-modal/ReviewModal'
import InquiryModal from './components/inquiry-modal/InquiryModal'

// Lazy load large/infrequent components
const SearchResults = lazy(() => import('./components/search-results/SearchResults'))
const ProviderProfile = lazy(() => import('./components/provider-profile/ProviderProfile'))
const GetListed = lazy(() => import('./components/get-listed/GetListed'))
const Methodology = lazy(() => import('./components/methodology/Methodology'))
const ReviewsDirectory = lazy(() => import('./components/reviews-directory/ReviewsDirectory'))
const AccountDashboard = lazy(() => import('./components/account-dashboard/AccountDashboard'))
const ProviderDashboard = lazy(() => import('./components/provider-dashboard/ProviderDashboard'))
const FullRankings = lazy(() => import('./components/full-rankings/FullRankings'))
const PaymentPage = lazy(() => import('./components/payment-page/PaymentPage'))
const IndustriesLanding = lazy(() => import('./components/industries-landing/IndustriesLanding'))
const CapabilitiesLanding = lazy(() => import('./components/capabilities-landing/CapabilitiesLanding'))
const CaseStudiesLanding = lazy(() => import('./components/case-studies-landing/CaseStudiesLanding'))
const CaseStudyDetail = lazy(() => import('./components/case-study-detail/CaseStudyDetail'))
const ProvidersLanding = lazy(() => import('./components/providers-landing/ProvidersLanding'))
const AdvertisingLanding = lazy(() => import('./components/advertising-landing/AdvertisingLanding'))
const ClaimProfileLanding = lazy(() => import('./components/claim-profile-landing/ClaimProfileLanding'))
const NeuralMatchingLanding = lazy(() => import('./components/neural-matching-landing/NeuralMatchingLanding'))
const NeuralMatchingResults = lazy(() => import('./components/neural-matching-results/NeuralMatchingResults'))
const CmsDashboard = lazy(() => import('./components/cms-dashboard/CmsDashboard'))
const ProviderSponsorship = lazy(() => import('./components/provider-sponsorship/ProviderSponsorship'))
const AboutUs = lazy(() => import('./components/about-us/AboutUs'))
const NewsletterLanding = lazy(() => import('./components/newsletter-landing/NewsletterLanding'))
const PartnerProgram = lazy(() => import('./components/partner-program/PartnerProgram'))
const PartnershipApplication = lazy(() => import('./components/partnership-application/PartnershipApplication'))
const MarketResearch = lazy(() => import('./components/market-research/MarketResearch'))
const HowToHire = lazy(() => import('./components/how-to-hire/HowToHire'))
const ProjectCatalog = lazy(() => import('./components/project-catalog/ProjectCatalog'))
const TalentScout = lazy(() => import('./components/talent-scout/TalentScout'))
const SafetySecurity = lazy(() => import('./components/safety-security/SafetySecurity'))
import { 
  Users, 
  Globe, 
  Award, 
  TrendingUp, 
  Cpu, 
  Zap,
  ArrowRight
} from 'lucide-react'
import { INDUSTRIES, USE_CASES, MOCK_PROVIDERS, RECENT_REVIEWS } from './constants'
import { Provider, Industry, UseCase } from './types'
import { useViewNavigation, useAuth, useModals, useShortlist, useInquiries } from './hooks'

function App () {
  // Custom hooks
  const {
    view,
    selectedProviders,
    claimingProvider,
    activeCategory,
    searchQuery,
    matchingCriteria,
    setView,
    setSelectedProviders,
    setClaimingProvider: _setClaimingProvider,
    setActiveCategory: _setActiveCategory,
    setSearchQuery: _setSearchQuery,
    setMatchingCriteria: _setMatchingCriteria,
    navigateToView,
    scrollToTop
  } = useViewNavigation()

  const {
    isLoggedIn,
    userRole,
    isProviderVerified,
    setIsLoggedIn,
    setUserRole,
    setIsProviderVerified,
    handleLogin,
    handleLogout,
    verifyProvider: _verifyProvider
  } = useAuth()

  const {
    isLoginOpen,
    isProviderLoginOpen,
    isReviewOpen,
    isInquiryOpen,
    setIsLoginOpen,
    setIsProviderLoginOpen,
    setIsReviewOpen,
    setIsInquiryOpen,
    openLogin,
    closeLogin: _closeLogin,
    openInquiry,
    closeInquiry: _closeInquiry
  } = useModals()

  const {
    shortlist,
    toggleShortlist,
    removeFromShortlist
  } = useShortlist()

  const {
    inquiries,
    addMultipleInquiries
  } = useInquiries()

  // Local state
  const [dashboardSubView, setDashboardSubView] = useState<'shortlist' | 'profile' | 'settings' | 'inquiries'>('shortlist')
  const [selectedTier, setSelectedTier] = useState<string | null>(null)

  // Memoize top providers to ensure consistency between TopRated and Deduplication logic
  const topRatedProviders = useMemo(() => 
    [...MOCK_PROVIDERS].sort((a, b) => b.rating - a.rating).slice(0, 3)
  , [])

  // Filter Qualified Partners to ensure NO overlap with Top Rated section
  const qualifiedPartners = useMemo(() => {
    const topIds = topRatedProviders.map(p => p.id)
    return MOCK_PROVIDERS.filter(p => !topIds.includes(p.id)).slice(0, 8)
  }, [topRatedProviders])

  const handleSearch = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase().trim()
    
    const industryMatch = INDUSTRIES.find(i => i.name.toLowerCase() === lowerQuery)
    const useCaseMatch = USE_CASES.find(u => u.name.toLowerCase() === lowerQuery)

    if (industryMatch) {
      navigateToView('results', { category: industryMatch, query: '', providers: [] })
    } else if (useCaseMatch) {
      navigateToView('results', { category: useCaseMatch, query: '', providers: [] })
    } else {
      navigateToView('results', { category: null, query, providers: [] })
    }
  }, [navigateToView])

  const handleGoHome = useCallback(() => {
    navigateToView('home', { providers: [], category: null, query: '' })
  }, [navigateToView])

  const handleViewProfile = useCallback((provider: Provider) => {
    navigateToView('provider', { providers: [provider] })
  }, [navigateToView])

  const handleRequestQuote = useCallback((input: Provider | Provider[]) => {
    const providersArray = Array.isArray(input) ? input : [input]
    setSelectedProviders(providersArray)
    openInquiry()
  }, [setSelectedProviders, openInquiry])

  const handleGetListed = useCallback(() => {
    navigateToView('get-listed', { providers: [], category: null })
  }, [navigateToView])

  const handleClaimProfile = useCallback((provider: Provider) => {
    navigateToView('claim-profile', { claimProvider: provider })
  }, [navigateToView])

  const handleNeuralMatching = useCallback(() => {
    navigateToView('neural-matching', { providers: [], category: null })
  }, [navigateToView])

  const handleNeuralMatchingComplete = useCallback((criteria: any) => {
    navigateToView('neural-matching-results', { criteria })
  }, [navigateToView])

  const handleMethodology = useCallback(() => {
    navigateToView('methodology', { providers: [], category: null })
  }, [navigateToView])

  const handleReviews = useCallback(() => {
    navigateToView('reviews', { providers: [], category: null })
  }, [navigateToView])

  const handleCaseStudies = useCallback(() => {
    navigateToView('case-studies-landing', { providers: [], category: null })
  }, [navigateToView])

  const handleMarketResearch = useCallback(() => {
    navigateToView('market-research', { providers: [], category: null })
  }, [navigateToView])

  const handleHowToHire = useCallback(() => {
    navigateToView('how-to-hire', { providers: [], category: null })
  }, [navigateToView])

  const handleProjectCatalog = useCallback(() => {
    navigateToView('project-catalog', { providers: [], category: null })
  }, [navigateToView])

  const handleTalentScout = useCallback(() => {
    navigateToView('talent-scout', { providers: [], category: null })
  }, [navigateToView])

  const handleSafetySecurity = useCallback(() => {
    navigateToView('safety-security', { providers: [], category: null })
  }, [navigateToView])

  const handleCaseStudyDetail = useCallback(() => {
    setView('case-study-detail')
    scrollToTop()
  }, [setView, scrollToTop])

  const handleViewAllProviders = useCallback(() => {
    navigateToView('providers-landing', { providers: [], category: null })
  }, [navigateToView])

  const handleViewAdvertising = useCallback(() => {
    navigateToView('advertising-landing', { providers: [], category: null })
  }, [navigateToView])

  const handleRankings = useCallback(() => {
    navigateToView('rankings', { providers: [], category: null })
  }, [navigateToView])

  const handleAboutUs = useCallback(() => {
    navigateToView('about-us', { providers: [], category: null })
  }, [navigateToView])

  const handleNewsletter = useCallback(() => {
    navigateToView('newsletter-landing', { providers: [], category: null })
  }, [navigateToView])

  const handlePartnerProgram = useCallback(() => {
    navigateToView('partner-program', { providers: [], category: null })
  }, [navigateToView])

  const handlePartnershipApplication = useCallback(() => {
    navigateToView('partnership-application', { providers: [], category: null })
  }, [navigateToView])

  const handleAccount = useCallback((subView: 'shortlist' | 'profile' | 'settings' | 'inquiries' = 'shortlist') => {
    if (isLoggedIn) {
      if (userRole === 'provider') {
        navigateToView('provider-account', { providers: [], category: null })
      } else {
        setDashboardSubView(subView)
        navigateToView('account', { providers: [], category: null })
      }
    } else {
      openLogin()
    }
  }, [isLoggedIn, userRole, navigateToView, openLogin])

  const handleLoginSuccess = useCallback((role: 'buyer' | 'provider' = 'buyer', tier?: string) => {
    handleLogin(role)
    if (role === 'provider') {
      if (tier === 'Verified' || selectedTier === 'Verified') {
        setView('payment')
      } else {
        setView('provider-account')
      }
    } else {
      if (view !== 'home' && view !== 'results' && view !== 'provider') {
        setView('home')
      }
    }
    scrollToTop()
  }, [handleLogin, selectedTier, view, setView, scrollToTop])

  const handleLogoutClick = useCallback(() => {
    handleLogout()
    setView('home')
  }, [handleLogout, setView])

  const handleItemClick = useCallback((item: Industry | UseCase) => {
    navigateToView('results', { category: item, query: '', providers: [] })
  }, [navigateToView])

  const handleViewAllIndustries = useCallback(() => {
    navigateToView('industries-landing', { providers: [], category: null })
  }, [navigateToView])

  const handleViewAllCapabilities = useCallback(() => {
    navigateToView('capabilities-landing', { providers: [], category: null })
  }, [navigateToView])

  const handleContactSuccess = useCallback((projectData: any) => {
    addMultipleInquiries(selectedProviders, projectData)
    handleLogin('buyer')
    setDashboardSubView('inquiries')
    navigateToView('account', { providers: [], category: null })
  }, [addMultipleInquiries, selectedProviders, handleLogin, navigateToView])

  const providerBenefits = useMemo(() => [
    {
      title: 'Targeted Enterprise Leads',
      desc: 'Connect directly with decision-makers from Fortune 500s actively seeking AI partners.',
      icon: <Users className="w-6 h-6 text-white" />
    },
    {
      title: 'Global Search Visibility',
      desc: 'Rank across 50+ specialized AI categories and industry niches.',
      icon: <Globe className="w-6 h-6 text-white" />
    },
    {
      title: 'Verified Industry Authority',
      desc: 'Build instant trust with the \'Verified Partner\' badge and technical audits.',
      icon: <Award className="w-6 h-6 text-white" />
    },
    {
      title: 'Market Intelligence',
      desc: 'Access real-time data on trending sectors and technical needs.',
      icon: <TrendingUp className="w-6 h-6 text-white" />
    },
    {
      title: 'AI Match-Making',
      desc: 'Our neural selection engine recommends you based on your tech stack.',
      icon: <Cpu className="w-6 h-6 text-white" />
    },
    {
      title: 'Unrivaled ROI',
      desc: 'Join a marketplace where one listing puts you in front of thousands of CTOs.',
      icon: <Zap className="w-6 h-6 text-white" />
    }
  ], [])

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#0071e3]/10 selection:text-[#0071e3]">
      {view !== 'payment' && view !== 'cms' && view !== 'partnership-application' && (
        <Header 
          onLogoClick={handleGoHome} 
          onListAgency={handleGetListed} 
          onIndustryClick={handleItemClick}
          onViewAllIndustries={handleViewAllIndustries}
          onUseCaseClick={handleItemClick}
          onViewAllCapabilities={handleViewAllCapabilities}
          onCaseStudiesClick={handleCaseStudies}
          onMarketResearchClick={handleMarketResearch}
          onMethodologyClick={handleMethodology}
          onReviewsClick={handleReviews}
          onViewAllProviders={handleViewAllProviders}
          onViewAllTalent={handleTalentScout}
          onLoginClick={() => setIsLoginOpen(true)}
          onAccountClick={(sub) => handleAccount(sub as any)}
          onLogout={handleLogoutClick}
          isLoggedIn={isLoggedIn}
        />
      )}
      
      <main className="flex-grow">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0071e3]"></div></div>}>
          {view === 'home' && (
            <>
              <Hero onSearch={handleSearch} />
              <TopRatedSection onViewProfile={handleViewProfile} onRankingsClick={handleRankings} />
              <section className="bg-white border-b border-gray-100">
                <div className="max-w-[1400px] mx-auto px-8">
                  <CategoryGrid 
                    title="Industry Segments" 
                    items={INDUSTRIES.slice(0, 8)} 
                    type="industry" 
                    onItemClick={handleItemClick} 
                  />
                </div>
              </section>
            
              <section className="bg-white py-10">
                <div className="max-w-[1400px] mx-auto px-8">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-6">
                    <div>
                      <h2 className="text-[32px] font-extrabold tracking-tight text-[#1d1d1f]">Qualified Partners</h2>
                      <p className="text-[16px] text-[#86868b] mt-1 font-medium">Browse our exhaustive list of verified AI service providers.</p>
                    </div>
                  </div>
                
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Use the DEDUPLICATED qualifiedPartners list to ensure variety */}
                    {qualifiedPartners.map((provider) => (
                      <div key={provider.id} onClick={() => handleViewProfile(provider)} className="cursor-pointer">
                        <ProviderCard provider={provider} />
                      </div>
                    ))}
                  </div>
                
                  <div className="mt-10 text-center">
                    <button onClick={handleViewAllProviders} className="px-9 py-3.5 btn-apple text-[14px] gap-3 mx-auto shadow-xl group">
                    View All 1,840 Providers
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </section>

              <section className="bg-white py-2 px-6">
                <div className="max-w-[1400px] mx-auto">
                  <div className="bg-[#1d1d1f] rounded-[40px] p-8 lg:p-10 relative overflow-hidden text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] border border-gray-800">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
                    <div className="relative z-10">
                      <div className="mb-10 flex flex-col items-center text-center">
                        <h3 className="text-[32px] lg:text-[44px] font-extrabold tracking-tighter mb-3 leading-tight">Scale your AI agency <span className="text-[#0071e3]">to the next level.</span></h3>
                        <div className="w-16 h-1 bg-[#0071e3] rounded-full"></div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
                        {providerBenefits.map((benefit, idx) => (
                          <div key={idx} className="group transition-all flex gap-4">
                            <div 
                              className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center 
                                       bg-gradient-to-br from-[#0071e3] to-[#004a99] 
                                       border border-white/20 
                                       shadow-[0_0_20px_rgba(0,113,227,0.4)] 
                                       animate-shine animate-float overflow-hidden"
                              style={{ animationDelay: `${idx * 0.5}s` }}
                            >
                              <div className="relative z-10">{benefit.icon}</div>
                            </div>
                            <div>
                              <h4 className="text-[16px] font-extrabold text-white mb-0.5 tracking-tight group-hover:text-[#0071e3] transition-colors">{benefit.title}</h4>
                              <p className="text-[12px] text-gray-400 font-medium leading-tight line-clamp-2">{benefit.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-10 flex flex-col items-center gap-6">
                        <button onClick={handleGetListed} className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-3.5 rounded-full font-black text-[15px] shadow-2xl shadow-blue-500/20 active:scale-95 transition-all whitespace-nowrap">Get listed on CoreIndex</button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white border-y border-gray-100 mt-6">
                <div className="max-w-[1400px] mx-auto px-8">
                  <CategoryGrid title="Popular AI Services" items={USE_CASES.slice(0, 8)} type="useCase" onItemClick={handleItemClick} />
                </div>
              </section>
              <ReviewFeed reviews={RECENT_REVIEWS} />
            </>
          )}
          {view === 'results' && (
            <SearchResults 
              onViewProfile={handleViewProfile} 
              onRequestQuote={handleRequestQuote}
              activeCategory={activeCategory} 
              searchQuery={searchQuery}
              onNeuralMatching={handleNeuralMatching} 
              onSearch={handleSearch}
            />
          )}
          {view === 'provider' && selectedProviders.length > 0 && (
            <ProviderProfile 
              provider={selectedProviders[0]} 
              onBack={handleGoHome} 
              shortlist={shortlist}
              onToggleShortlist={toggleShortlist}
              onWriteReview={() => setIsReviewOpen(true)}
              onViewProfile={handleViewProfile}
              onClaimPage={() => handleClaimProfile(selectedProviders[0])}
              onContactCompany={() => setIsInquiryOpen(true)}
              isLoggedIn={isLoggedIn}
              onLoginClick={() => setIsLoginOpen(true)}
            />
          )}
          {view === 'industries-landing' && (
            <IndustriesLanding onIndustryClick={handleItemClick} onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
          )}
          {view === 'capabilities-landing' && (
            <CapabilitiesLanding onCapabilityClick={handleItemClick} onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
          )}
          {view === 'case-studies-landing' && (
            <CaseStudiesLanding onBack={handleGoHome} onViewProvider={handleViewProfile} onCaseStudyClick={handleCaseStudyDetail} />
          )}
          {view === 'market-research' && (
            <MarketResearch onBack={handleGoHome} />
          )}
          {view === 'how-to-hire' && (
            <HowToHire onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
          )}
          {view === 'project-catalog' && (
            <ProjectCatalog onBack={handleGoHome} onViewProvider={handleViewProfile} />
          )}
          {view === 'talent-scout' && (
            <TalentScout onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
          )}
          {view === 'safety-security' && (
            <SafetySecurity onBack={handleGoHome} />
          )}
          {view === 'case-study-detail' && (
            <CaseStudyDetail onBack={handleCaseStudies} onViewProvider={handleViewProfile} />
          )}
          {view === 'providers-landing' && (
            <ProvidersLanding onBack={handleGoHome} onViewProfile={handleViewProfile} onNeuralMatching={handleNeuralMatching} />
          )}
          {view === 'advertising-landing' && (
            <AdvertisingLanding onBack={handleGetListed} onSponsorshipClick={() => setView('provider-sponsorship')} />
          )}
          {view === 'claim-profile' && claimingProvider && (
            <ClaimProfileLanding 
              provider={claimingProvider} 
              onBack={() => setView('provider')} 
              onSelectTier={(tier) => {
                setSelectedTier(tier)
                handleLoginSuccess('provider', tier)
              }}
            />
          )}
          {view === 'neural-matching' && (
            <NeuralMatchingLanding onBack={handleGoHome} onComplete={handleNeuralMatchingComplete} />
          )}
          {view === 'neural-matching-results' && (
            <NeuralMatchingResults criteria={matchingCriteria} onBack={handleGoHome} onViewProfile={handleViewProfile} />
          )}
          {view === 'get-listed' && (
            <GetListed 
              onBack={handleGoHome} 
              onViewAdvertising={handleViewAdvertising}
              onProviderLogin={(role, tier) => {
                setSelectedTier(tier || null)
                handleLoginSuccess(role, tier)
              }} 
            />
          )}
          {view === 'payment' && (
            <PaymentPage 
              onSuccess={() => {
                setIsProviderVerified(true)
                setView('provider-account')
              }} 
              onCancel={() => setView('get-listed')}
            />
          )}
          {view === 'methodology' && <Methodology onBack={handleGoHome} />}
          {view === 'reviews' && <ReviewsDirectory onViewProfile={handleViewProfile} onBack={handleGoHome} />}
          {view === 'rankings' && <FullRankings onViewProfile={handleViewProfile} onBack={handleGoHome} />}
          {view === 'about-us' && <AboutUs onBack={handleGoHome} />}
          {view === 'newsletter-landing' && <NewsletterLanding onBack={handleGoHome} />}
          {view === 'partner-program' && <PartnerProgram onBack={handleGoHome} onApply={handlePartnershipApplication} />}
          {view === 'partnership-application' && <PartnershipApplication onBack={handlePartnerProgram} />}
          {view === 'account' && (
            <AccountDashboard 
              initialTab={dashboardSubView}
              shortlist={shortlist} 
              inquiries={inquiries}
              onViewProfile={handleViewProfile} 
              onRemoveFromShortlist={removeFromShortlist} 
            />
          )}
          {view === 'provider-account' && (
            <ProviderDashboard 
              verified={isProviderVerified}
              onUpgrade={() => setView('payment')} 
              onManageSponsorship={() => setView('provider-sponsorship')}
            />
          )}
          {view === 'cms' && <CmsDashboard onBack={handleGoHome} />}
          {view === 'provider-sponsorship' && <ProviderSponsorship onBack={() => setView('provider-account')} />}
        </Suspense>
      </main>

      {view !== 'payment' && view !== 'cms' && view !== 'provider-sponsorship' && view !== 'partnership-application' && (
        <Footer 
          onListAgency={handleGetListed} 
          onProviderLogin={() => {
            setIsLoggedIn(true)
            setUserRole('provider')
            setIsProviderVerified(false)
            setView('provider-account')
            window.scrollTo({ top: 0 })
          }} 
          onProviderVerifiedLogin={() => {
            setIsLoggedIn(true)
            setUserRole('provider')
            setIsProviderVerified(true)
            setView('provider-account')
            window.scrollTo({ top: 0 })
          }}
          onLoginClick={() => setIsLoginOpen(true)}
          onNeuralMatching={handleNeuralMatching}
          onCmsClick={() => { setView('cms'); window.scrollTo({ top: 0 }) }}
          onAdvertisingClick={handleViewAdvertising}
          onAboutClick={handleAboutUs}
          onNewsletterClick={handleNewsletter}
          onPartnerProgramClick={handlePartnerProgram}
          onHowToHireClick={handleHowToHire}
          onProjectCatalogClick={handleProjectCatalog}
          onSafetySecurityClick={handleSafetySecurity}
        />
      )}
      
      <div id="modals">
        <LoginModal 
          isOpen={isLoginOpen} 
          onClose={() => setIsLoginOpen(false)} 
          onLoginSuccess={() => handleLoginSuccess('buyer')}
        />

        <ProviderLoginModal
          isOpen={isProviderLoginOpen}
          onClose={() => setIsProviderLoginOpen(false)}
          onLoginSuccess={() => handleLoginSuccess('provider')}
        />

        <ReviewModal
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
          provider={selectedProviders[0] || null}
          isLoggedIn={isLoggedIn}
          onLoginSuccess={() => handleLoginSuccess('buyer')}
        />

        <InquiryModal
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
          providers={selectedProviders}
          isLoggedIn={isLoggedIn}
          onSuccess={handleContactSuccess}
        />
      </div>
    </div>
  )
}

export default App
