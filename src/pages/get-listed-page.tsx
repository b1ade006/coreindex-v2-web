import { useNavigate } from 'react-router-dom'
import GetListed from '../components/get-listed/GetListed'

function GetListedPage () {
  const navigate = useNavigate()

  return (
    <GetListed 
      onBack={() => navigate('/')}
      onViewAdvertising={() => navigate('/advertising')}
      onProviderLogin={(role, tier) => {
        navigate(role === 'provider' ? '/provider-account' : '/account')
      }}
    />
  )
}

export default GetListedPage
