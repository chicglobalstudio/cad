// Dependencies
import { getBreadcrumbsAndTitle } from 'lib/sitetree.mjs'
import frontmatter from 'prebuild/frontmatter.json' with { type: 'json' }
// Hooks
import { usePath } from 'hooks/usePath'
// Components
import { Breadcrumbs as PkgBreadcrumbs } from '@freesewing/react/components/Breadcrumbs'
import { Link } from 'components/Link'

export const Breadcrumbs = (props) => {
  const { path } = usePath()
  const crumbs = getBreadcrumbsAndTitle(path, frontmatter)
  const title = frontmatter[path].sidebar_label || frontmatter[path].title || 'FreeSewing'
  console.log({ path, crumbs, title })

  return <PkgBreadcrumbs {...{ crumbs, title, Link }} />
}
