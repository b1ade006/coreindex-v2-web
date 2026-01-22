import { useLocation, useNavigate } from 'react-router-dom'
import NeuralMatchingResults from '../components/neural-matching-results/NeuralMatchingResults'
import { Provider } from '../types'

function NeuralMatchingResultsPage () {
  const location = useLocation()
  const navigate = useNavigate()
  const criteria = location.state?.criteria

  const handleViewProfile = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  return (
    <NeuralMatchingResults 
      criteria={criteria}
      onBack={() => navigate('/')}
      onViewProfile={handleViewProfile}
    />
  )
}

export default NeuralMatchingResultsPage
