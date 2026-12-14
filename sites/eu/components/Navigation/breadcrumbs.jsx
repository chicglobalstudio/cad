// Dependencies
import { getBreadcrumbs } from 'lib/sitetree.mjs'
import { frontmatter } from 'prebuild/frontmatter.mjs'
// Hooks
import { usePath } from 'hooks/usePath'
// Components
import { Breadcrumbs as PkgBreadcrumbs } from '@freesewing/react/components/Breadcrumbs'
import { Link } from 'components/Link'

export const Breadcrumbs = () => {
  const { path } = usePath()

  return <PkgBreadcrumbs crumbs={getBreadcrumbs(path, frontmatter)} Link={Link} crumbsIncludeCurrentPage />
}
