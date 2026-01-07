import { useLocation, useNavigate } from 'react-router-dom'
import SearchResults from '../components/search-results/SearchResults'
import { Provider } from '../types'

function SearchResultsPage () {
  const location = useLocation()
  const navigate = useNavigate()
  const { category, query } = location.state || {}

  const handleViewProfile = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  const handleRequestQuote = (provider: Provider | Provider[]) => {
    navigate('/search', { state: { selectedProviders: Array.isArray(provider) ? provider : [provider] } })
  }

  const handleNeuralMatching = () => {
    navigate('/neural-matching')
  }

  const handleSearch = (searchQuery: string) => {
    navigate('/search', { state: { query: searchQuery } })
  }

  return (
    <SearchResults 
      onViewProfile={handleViewProfile}
      onRequestQuote={handleRequestQuote}
      activeCategory={category}
      searchQuery={query || ''}
      onNeuralMatching={handleNeuralMatching}
      onSearch={handleSearch}
    />
  )
}

export default SearchResultsPage
