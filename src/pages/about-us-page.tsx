import { useNavigate } from 'react-router-dom'
import AboutUs from '../components/about-us/AboutUs'

function AboutUsPage () {
  const navigate = useNavigate()
  return <AboutUs onBack={() => navigate('/')} />
}

export default AboutUsPage
