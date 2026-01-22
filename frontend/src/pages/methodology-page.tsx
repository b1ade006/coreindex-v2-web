import { useNavigate } from 'react-router-dom'
import Methodology from '../components/methodology/Methodology'

function MethodologyPage () {
  const navigate = useNavigate()
  return <Methodology onBack={() => navigate('/')} />
}

export default MethodologyPage
