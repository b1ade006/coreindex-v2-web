import { useNavigate } from 'react-router-dom'
import PaymentPage from '../components/payment-page/PaymentPage'
import { useAuth } from '../hooks'

function PaymentPageWrapper () {
  const navigate = useNavigate()
  const { setIsProviderVerified } = useAuth()

  return (
    <PaymentPage 
      onSuccess={() => {
        setIsProviderVerified(true)
        navigate('/provider-account')
      }}
      onCancel={() => navigate('/get-listed')}
    />
  )
}

export default PaymentPageWrapper
