import { useNavigate } from 'react-router-dom'
import ReviewsDirectory from '../components/reviews-directory/ReviewsDirectory'
import { Provider } from '../types'

function ReviewsDirectoryPage () {
  const navigate = useNavigate()
  
  const handleViewProfile = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  return <ReviewsDirectory onViewProfile={handleViewProfile} onBack={() => navigate('/')} />
}

export default ReviewsDirectoryPage
