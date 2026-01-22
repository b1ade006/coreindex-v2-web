import { useLocation, useNavigate } from 'react-router-dom'
import AccountDashboard from '../components/account-dashboard/AccountDashboard'
import { useShortlist, useInquiries } from '../hooks'
import { Provider } from '../types'

function AccountDashboardPage () {
  const location = useLocation()
  const navigate = useNavigate()
  const { shortlist, removeFromShortlist } = useShortlist()
  const { inquiries } = useInquiries()
  const initialTab = location.state?.subView || 'shortlist'

  const handleViewProfile = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  return (
    <AccountDashboard 
      initialTab={initialTab}
      shortlist={shortlist}
      inquiries={inquiries}
      onViewProfile={handleViewProfile}
      onRemoveFromShortlist={removeFromShortlist}
    />
  )
}

export default AccountDashboardPage
