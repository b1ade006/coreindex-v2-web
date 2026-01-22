import { useNavigate } from 'react-router-dom'
import CapabilitiesLanding from '../components/capabilities-landing/CapabilitiesLanding'
import { Industry, UseCase } from '../types'

function CapabilitiesLandingPage () {
  const navigate = useNavigate()
  
  const handleCapabilityClick = (item: Industry | UseCase) => {
    navigate('/search', { state: { category: item } })
  }

  return (
    <CapabilitiesLanding 
      onCapabilityClick={handleCapabilityClick}
      onBack={() => navigate('/')}
      onNeuralMatching={() => navigate('/neural-matching')}
    />
  )
}

export default CapabilitiesLandingPage
