import { useNavigate } from 'react-router-dom'
import CmsDashboard from '../components/cms-dashboard/CmsDashboard'

function CmsDashboardPage () {
  const navigate = useNavigate()
  return <CmsDashboard onBack={() => navigate('/')} />
}

export default CmsDashboardPage
