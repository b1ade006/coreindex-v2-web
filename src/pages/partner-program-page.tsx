import { useNavigate } from 'react-router-dom'
import PartnerProgram from '../components/partner-program/PartnerProgram'

function PartnerProgramPage () {
  const navigate = useNavigate()

  return (
    <PartnerProgram 
      onBack={() => navigate('/')}
      onApply={() => navigate('/partnership-application')}
    />
  )
}

export default PartnerProgramPage
