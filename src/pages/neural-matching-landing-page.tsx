import { useNavigate } from 'react-router-dom'
import NeuralMatchingLanding from '../components/neural-matching-landing/NeuralMatchingLanding'

function NeuralMatchingLandingPage () {
  const navigate = useNavigate()

  const handleComplete = (criteria: any) => {
    navigate('/neural-matching/results', { state: { criteria } })
  }

  return (
    <NeuralMatchingLanding 
      onBack={() => navigate('/')}
      onComplete={handleComplete}
    />
  )
}

export default NeuralMatchingLandingPage
