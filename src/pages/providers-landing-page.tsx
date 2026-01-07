import { useNavigate } from 'react-router-dom'
import ProvidersLanding from '../components/providers-landing/ProvidersLanding'
import { Provider } from '../types'

function ProvidersLandingPage () {
  const navigate = useNavigate()
  
  const handleViewProfile = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  return (
    <ProvidersLanding 
      onBack={() => navigate('/')}
      onViewProfile={handleViewProfile}
      onNeuralMatching={() => navigate('/neural-matching')}
    />
  )
}

export default ProvidersLandingPage
