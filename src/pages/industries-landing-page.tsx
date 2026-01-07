import { useNavigate } from 'react-router-dom'
import IndustriesLanding from '../components/industries-landing/IndustriesLanding'
import { Industry, UseCase } from '../types'

function IndustriesLandingPage () {
  const navigate = useNavigate()
  
  const handleIndustryClick = (item: Industry | UseCase) => {
    navigate('/search', { state: { category: item } })
  }

  return (
    <IndustriesLanding 
      onIndustryClick={handleIndustryClick}
      onBack={() => navigate('/')}
      onNeuralMatching={() => navigate('/neural-matching')}
    />
  )
}

export default IndustriesLandingPage
