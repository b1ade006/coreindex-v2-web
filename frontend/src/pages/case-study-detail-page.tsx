import { useNavigate } from 'react-router-dom'
import CaseStudyDetail from '../components/case-study-detail/CaseStudyDetail'
import { Provider } from '../types'

function CaseStudyDetailPage () {
  const navigate = useNavigate()
  
  const handleViewProvider = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  return (
    <CaseStudyDetail 
      onBack={() => navigate('/case-studies')}
      onViewProvider={handleViewProvider}
    />
  )
}

export default CaseStudyDetailPage
