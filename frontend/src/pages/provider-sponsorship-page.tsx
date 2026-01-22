import { useNavigate } from 'react-router-dom'
import ProviderSponsorship from '../components/provider-sponsorship/ProviderSponsorship'

function ProviderSponsorshipPage () {
  const navigate = useNavigate()
  return <ProviderSponsorship onBack={() => navigate('/provider-account')} />
}

export default ProviderSponsorshipPage
