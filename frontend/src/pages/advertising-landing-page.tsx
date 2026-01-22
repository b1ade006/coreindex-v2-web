import { useNavigate } from 'react-router-dom'
import AdvertisingLanding from '../components/advertising-landing/AdvertisingLanding'

function AdvertisingLandingPage () {
  const navigate = useNavigate()

  return (
    <AdvertisingLanding 
      onBack={() => navigate('/get-listed')}
      onSponsorshipClick={() => navigate('/sponsorship')}
    />
  )
}

export default AdvertisingLandingPage
