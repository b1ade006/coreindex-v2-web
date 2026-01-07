import { Suspense } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'
import { useAuth } from '../hooks'

function MainLayout () {
  const navigate = useNavigate()
  const { isLoggedIn, setIsLoggedIn, setUserRole, setIsProviderVerified } = useAuth()

  const handleLogoClick = () => navigate('/')
  const handleListAgency = () => navigate('/get-listed')
  const handleViewAllIndustries = () => navigate('/industries')
  const handleViewAllCapabilities = () => navigate('/capabilities')
  const handleCaseStudiesClick = () => navigate('/case-studies')
  const handleMarketResearchClick = () => navigate('/market-research')
  const handleMethodologyClick = () => navigate('/methodology')
  const handleReviewsClick = () => navigate('/reviews')
  const handleViewAllProviders = () => navigate('/providers')
  const handleViewAllTalent = () => navigate('/talent')
  const handleNeuralMatching = () => navigate('/neural-matching')
  const handleAdvertisingClick = () => navigate('/advertising')
  const handleAboutClick = () => navigate('/about')
  const handleNewsletterClick = () => navigate('/newsletter')
  const handlePartnerProgramClick = () => navigate('/partner-program')
  const handleHowToHireClick = () => navigate('/how-to-hire')
  const handleProjectCatalogClick = () => navigate('/projects')
  const handleSafetySecurityClick = () => navigate('/safety')

  const handleItemClick = (item: any) => {
    navigate('/search', { state: { category: item } })
  }

  const handleLoginClick = () => {
    // Modal logic handled by parent
  }

  const handleAccountClick = (subView?: string) => {
    if (isLoggedIn) {
      navigate('/account', { state: { subView } })
    } else {
      handleLoginClick()
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole('buyer')
    navigate('/')
  }

  const handleProviderLogin = () => {
    setIsLoggedIn(true)
    setUserRole('provider')
    setIsProviderVerified(false)
    navigate('/provider-account')
  }

  const handleProviderVerifiedLogin = () => {
    setIsLoggedIn(true)
    setUserRole('provider')
    setIsProviderVerified(true)
    navigate('/provider-account')
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#0071e3]/10 selection:text-[#0071e3]">
      <Header 
        onLogoClick={handleLogoClick}
        onListAgency={handleListAgency}
        onIndustryClick={handleItemClick}
        onViewAllIndustries={handleViewAllIndustries}
        onUseCaseClick={handleItemClick}
        onViewAllCapabilities={handleViewAllCapabilities}
        onCaseStudiesClick={handleCaseStudiesClick}
        onMarketResearchClick={handleMarketResearchClick}
        onMethodologyClick={handleMethodologyClick}
        onReviewsClick={handleReviewsClick}
        onViewAllProviders={handleViewAllProviders}
        onViewAllTalent={handleViewAllTalent}
        onLoginClick={handleLoginClick}
        onAccountClick={handleAccountClick}
        onLogout={handleLogout}
        isLoggedIn={isLoggedIn}
      />
      
      <main className="flex-grow">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0071e3]"></div>
          </div>
        }>
          <Outlet />
        </Suspense>
      </main>

      <Footer 
        onListAgency={handleListAgency}
        onProviderLogin={handleProviderLogin}
        onProviderVerifiedLogin={handleProviderVerifiedLogin}
        onLoginClick={handleLoginClick}
        onNeuralMatching={handleNeuralMatching}
        onCmsClick={() => navigate('/cms')}
        onAdvertisingClick={handleAdvertisingClick}
        onAboutClick={handleAboutClick}
        onNewsletterClick={handleNewsletterClick}
        onPartnerProgramClick={handlePartnerProgramClick}
        onHowToHireClick={handleHowToHireClick}
        onProjectCatalogClick={handleProjectCatalogClick}
        onSafetySecurityClick={handleSafetySecurityClick}
      />
    </div>
  )
}

export default MainLayout
