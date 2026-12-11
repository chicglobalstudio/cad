// Dependencies
import { pageCount } from 'lib/sitetree.mjs'
// Components
import { PageWrapper } from 'components/Layout'
import { BookmarkIcon } from '@freesewing/react/components/Icon'
import { Popout } from '@freesewing/react/components/Popout'
import { Sitemap } from 'components/Navigation'

export default function SitemapPage() {
  return (
    <PageWrapper title="FreeSewing.dev Sitemap" Icon={BookmarkIcon}>
      <Popout title="Can't find your way?" type="tip">
        <p>
          The list below includes all {pageCount} pages that make up the FreeSewing.dev website.
        </p>
      </Popout>
      <Sitemap />
    </PageWrapper>
  )
}
