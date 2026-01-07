import { BrowserRouter, useRoutes } from 'react-router-dom'
import { routes } from './routes/route-config'
import LoginModal from './components/login-modal/LoginModal'
import ProviderLoginModal from './components/provider-login-modal/ProviderLoginModal'
import ReviewModal from './components/review-modal/ReviewModal'
import InquiryModal from './components/inquiry-modal/InquiryModal'
import { useAuth, useModals, useInquiries } from './hooks'
import { useState } from 'react'

function AppRoutes () {
  return useRoutes(routes)
}

function App () {
  const {
    isLoginOpen,
    isProviderLoginOpen,
    isReviewOpen,
    isInquiryOpen,
    setIsLoginOpen,
    setIsProviderLoginOpen,
    setIsReviewOpen,
    setIsInquiryOpen
  } = useModals()

  const { handleLogin } = useAuth()
  const { addMultipleInquiries } = useInquiries()
  const [selectedProviders, _setSelectedProviders] = useState<any[]>([])

  const handleLoginSuccess = (role: 'buyer' | 'provider' = 'buyer') => {
    handleLogin(role)
    setIsLoginOpen(false)
    setIsProviderLoginOpen(false)
  }

  const handleContactSuccess = (projectData: any) => {
    addMultipleInquiries(selectedProviders, projectData)
    handleLogin('buyer')
    setIsInquiryOpen(false)
  }

  return (
    <BrowserRouter>
      <AppRoutes />
      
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
          isLoggedIn={false}
          onLoginSuccess={() => handleLoginSuccess('buyer')}
        />

        <InquiryModal
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
          providers={selectedProviders}
          isLoggedIn={false}
          onSuccess={handleContactSuccess}
        />
      </div>
    </BrowserRouter>
  )
}

export default App
