import { useNavigate } from 'react-router-dom'
import SafetySecurity from '../components/safety-security/SafetySecurity'

function SafetySecurityPage () {
  const navigate = useNavigate()
  return <SafetySecurity onBack={() => navigate('/')} />
}

export default SafetySecurityPage
