import { useNavigate } from 'react-router-dom'
import TalentScout from '../components/talent-scout/TalentScout'

function TalentScoutPage () {
  const navigate = useNavigate()

  return (
    <TalentScout 
      onBack={() => navigate('/')}
      onNeuralMatching={() => navigate('/neural-matching')}
    />
  )
}

export default TalentScoutPage
