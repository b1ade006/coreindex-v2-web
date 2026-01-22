import { useNavigate } from 'react-router-dom'
import PartnershipApplication from '../components/partnership-application/PartnershipApplication'

function PartnershipApplicationPage () {
  const navigate = useNavigate()
  return <PartnershipApplication onBack={() => navigate('/partner-program')} />
}

export default PartnershipApplicationPage
