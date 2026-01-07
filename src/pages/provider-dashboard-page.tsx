import { useNavigate } from 'react-router-dom'
import ProviderDashboard from '../components/provider-dashboard/ProviderDashboard'
import { useAuth } from '../hooks'

function ProviderDashboardPage () {
  const navigate = useNavigate()
  const { isProviderVerified } = useAuth()

  return (
    <ProviderDashboard 
      verified={isProviderVerified}
      onUpgrade={() => navigate('/payment')}
      onManageSponsorship={() => navigate('/sponsorship')}
    />
  )
}

export default ProviderDashboardPage
