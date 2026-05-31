// Dependencies
import { getBreadcrumbsAndTitle } from 'lib/sitetree.mjs'
// Hooks
import { usePath } from 'hooks/usePath'
// Components
import { Breadcrumbs as PkgBreadcrumbs } from '@freesewing/react/components/Breadcrumbs'
import { Link } from 'components/Link'

export const Breadcrumbs = (props) => {
  const { path } = usePath()
  const [crumbs, title] = getBreadcrumbsAndTitle(path)

  return <PkgBreadcrumbs {...{ crumbs, title, Link }} />
}
