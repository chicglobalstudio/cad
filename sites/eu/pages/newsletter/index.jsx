// Dependencies
import { orderBy } from '@freesewing/utils'
import { newsletterTimeline } from 'prebuild/sitetree-newsletter.mjs'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { NewsletterIcon } from '@freesewing/react/components/Icon'
import { ImageCard, CardGrid } from '@freesewing/react/components/Card'
import { TimeAgo } from '@freesewing/react/components/Time'
import { Newsletter } from '@freesewing/react/components/Account'
import { NewsletterSignup } from '@freesewing/react/components/Newsletter'
import { UserVisitorContent } from '@freesewing/react/components/Role'

export default function BlogListPage() {
  const allPosts = orderBy(Object.values(newsletterTimeline), 'date', 'desc')

  return (
    <PageWrapper title="FreeSewing Newsletter" Icon={NewsletterIcon}>
      <div className="prose">
        <UserVisitorContent
          userContent={<Newsletter Link={Link} />}
          visitorContent={<NewsletterSignup />}
        />
        <h2>Previous editions</h2>
        <ul className="list list-inside list-disc ml-4">
          {allPosts.map((post) => (
            <li key={post.path} className="mb-1">
              <Link href={post.path} title={post.title}>
                <b>{post.title}</b>
              </Link>
              <span className="opacity-70 px-2 italic">
                (<TimeAgo iso={new Date(post.date).toISOString()} />)
              </span>
            </li>
          ))}
        </ul>
      </div>
    </PageWrapper>
  )
}
