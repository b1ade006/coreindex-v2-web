import { useNavigate } from 'react-router-dom'
import ProjectCatalog from '../components/project-catalog/ProjectCatalog'
import { Provider } from '../types'

function ProjectCatalogPage () {
  const navigate = useNavigate()
  
  const handleViewProvider = (provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }

  return (
    <ProjectCatalog 
      onBack={() => navigate('/')}
      onViewProvider={handleViewProvider}
    />
  )
}

export default ProjectCatalogPage
