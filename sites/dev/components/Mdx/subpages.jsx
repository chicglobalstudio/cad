// Hooks
import { useLocation } from 'react-router'
// Components
import { SiteTree } from 'components/Navigation'

export const SubPages = ({ depth = 0 }) => {
  const { pathname } = useLocation()

  return <SiteTree from={pathname} maxDepth={depth} />
}
