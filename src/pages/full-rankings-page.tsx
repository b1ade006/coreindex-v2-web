import { useNavigate } from 'react-router-dom'
import FullRankings from '../components/full-rankings/FullRankings'
import { Provider } from '../types'

function FullRankingsPage () {
  const navigate = useNavigate()
  
  const handleViewProfile = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  return <FullRankings onViewProfile={handleViewProfile} onBack={() => navigate('/')} />
}

export default FullRankingsPage
