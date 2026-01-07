import { useNavigate } from 'react-router-dom'
import CaseStudiesLanding from '../components/case-studies-landing/CaseStudiesLanding'
import { Provider } from '../types'

function CaseStudiesLandingPage () {
  const navigate = useNavigate()
  
  const handleViewProvider = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  const handleCaseStudyClick = () => {
    navigate('/case-studies/1')
  }

  return (
    <CaseStudiesLanding 
      onBack={() => navigate('/')}
      onViewProvider={handleViewProvider}
      onCaseStudyClick={handleCaseStudyClick}
    />
  )
}

export default CaseStudiesLandingPage
