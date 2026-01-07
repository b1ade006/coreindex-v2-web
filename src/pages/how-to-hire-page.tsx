import { useNavigate } from 'react-router-dom'
import HowToHire from '../components/how-to-hire/HowToHire'

function HowToHirePage () {
  const navigate = useNavigate()

  return (
    <HowToHire 
      onBack={() => navigate('/')}
      onNeuralMatching={() => navigate('/neural-matching')}
    />
  )
}

export default HowToHirePage
