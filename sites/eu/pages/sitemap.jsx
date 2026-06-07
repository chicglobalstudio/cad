// Dependencies
import { siteTree, pageCount } from 'lib/sitetree.mjs'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { BookmarkIcon } from '@freesewing/react/components/Icon'
import { Popout } from '@freesewing/react/components/Popout'

export default function SitemapPage() {
  return (
    <PageWrapper title="FreeSewing.eu Sitemap" Icon={BookmarkIcon}>
      <Popout title="Can't find your way?">
        <p>The list below includes all {pageCount} pages that make up the FreeSewing.eu website.</p>
      </Popout>
      <ShowBranch tree={siteTree} />
    </PageWrapper>
  )
}

const ShowBranch = ({ tree, prefix = '' }) => (
  <ul className="list list-disc ml-4">
    {Object.entries(tree).map(([id, data]) => (
      <li key={id}>
        {Object.keys(data.children).length > 0 ? (
          <>
            <Link href={`${prefix}/${id}`}>{data.title}</Link>
            <ShowBranch tree={data.children} prefix={`${prefix}/${id}`} />
          </>
        ) : (
          <Link href={`${prefix}/${id}`}>{data.title}</Link>
        )}
      </li>
    ))}
  </ul>
)
