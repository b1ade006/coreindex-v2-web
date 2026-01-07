import { useLocation, useNavigate, useParams } from 'react-router-dom'
import ProviderProfile from '../components/provider-profile/ProviderProfile'
import { useShortlist, useAuth, useModals } from '../hooks'
import { MOCK_PROVIDERS } from '../constants'
import { Provider } from '../types'

function ProviderProfilePage () {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { shortlist, toggleShortlist } = useShortlist()
  const { isLoggedIn } = useAuth()
  const { setIsReviewOpen, setIsLoginOpen, setIsInquiryOpen } = useModals()

  const provider = location.state?.provider || MOCK_PROVIDERS.find(p => p.id === id)

  if (!provider) {
    navigate('/')
    return null
  }

  const handleBack = () => navigate('/')
  
  const handleViewProfile = (p: Provider) => {
    navigate(`/providers/${p.id}`, { state: { provider: p } })
  }

  const handleClaimPage = () => {
    navigate('/claim-profile', { state: { provider } })
  }

  return (
    <ProviderProfile 
      provider={provider}
      onBack={handleBack}
      shortlist={shortlist}
      onToggleShortlist={toggleShortlist}
      onWriteReview={() => setIsReviewOpen(true)}
      onViewProfile={handleViewProfile}
      onClaimPage={handleClaimPage}
      onContactCompany={() => setIsInquiryOpen(true)}
      isLoggedIn={isLoggedIn}
      onLoginClick={() => setIsLoginOpen(true)}
    />
  )
}

export default ProviderProfilePage
