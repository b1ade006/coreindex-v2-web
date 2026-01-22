import { useLocation, useNavigate } from 'react-router-dom'
import ClaimProfileLanding from '../components/claim-profile-landing/ClaimProfileLanding'
import { useAuth } from '../hooks'

function ClaimProfileLandingPage () {
  const location = useLocation()
  const navigate = useNavigate()
  const { handleLogin } = useAuth()
  const provider = location.state?.provider

  if (!provider) {
    navigate('/')
    return null
  }

  const handleSelectTier = (tier: string) => {
    handleLogin('provider')
    if (tier === 'Verified') {
      navigate('/payment')
    } else {
      navigate('/provider-account')
    }
  }

  return (
    <ClaimProfileLanding 
      provider={provider}
      onBack={() => navigate(`/providers/${provider.id}`)}
      onSelectTier={handleSelectTier}
    />
  )
}

export default ClaimProfileLandingPage
