import { useNavigate } from 'react-router-dom'
import MarketResearch from '../components/market-research/MarketResearch'

function MarketResearchPage () {
  const navigate = useNavigate()
  return <MarketResearch onBack={() => navigate('/')} />
}

export default MarketResearchPage
