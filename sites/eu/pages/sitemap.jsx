// Dependencies
import { siteTree } from 'lib/sitetree.mjs'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { BookmarkIcon } from '@freesewing/react/components/Icon'
import { Popout } from '@freesewing/react/components/Popout'

export default function SitemapPage() {
  return (
    <PageWrapper title="FreeSewing.eu Sitemap" Icon={BookmarkIcon}>
      <Popout title="Can't find your way?">
        <p>The list below includes all pages on the FreeSewing.eu website.</p>
      </Popout>
      <ShowBranch tree={siteTree} />
    </PageWrapper>
  )
}

const ShowBranch = ({ tree }) => (
  <ul className="list list-disc ml-4">
    {Object.entries(tree).map(([id, data]) => (
      <li key={id}>
        {Object.keys(data.children).length > 0 ? (
          <>
            <Link href="">{data.title}</Link>
            <ShowBranch tree={data.children} />
          </>
        ) : (
          <Link href="">{data.title}</Link>
        )}
      </li>
    ))}
  </ul>
)
