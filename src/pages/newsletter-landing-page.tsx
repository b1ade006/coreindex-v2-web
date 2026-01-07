import { useNavigate } from 'react-router-dom'
import NewsletterLanding from '../components/newsletter-landing/NewsletterLanding'

function NewsletterLandingPage () {
  const navigate = useNavigate()
  return <NewsletterLanding onBack={() => navigate('/')} />
}

export default NewsletterLandingPage
