// Dependencies
import { orderBy, imageStaticUrl } from '@freesewing/utils'
import { blogTimeline } from 'prebuild/sitetree-blog.mjs'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { PostByline } from 'components/Post'
import { RssIcon } from '@freesewing/react/components/Icon'
import { ImageCard, CardGrid } from '@freesewing/react/components/Card'
import { TimeAgo } from '@freesewing/react/components/Time'

export default function BlogListPage() {
  const feature = 12 // Amount of recent posts to feature
  const allPosts = orderBy(Object.values(blogTimeline), 'date', 'desc')
  const recentPosts = allPosts.slice(0, feature)
  const otherPosts = allPosts.slice(feature)

  return (
    <PageWrapper title="FreeSewing Blog" Icon={RssIcon} wide>
      <CardGrid>
        {recentPosts.map((post) => (
          <ImageCard
            key={post.path}
            title={post.title}
            href={post.path}
            img={imageStaticUrl({ type: 'blog', id: post.path.split('/').pop() })}
            desc={<PostByline post={post} noLinks />}
            Link={Link}
          />
        ))}
      </CardGrid>
      <h2>Older posts</h2>
      <ul className="list list-inside list-disc ml-4">
        {otherPosts.map((post) => (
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
    </PageWrapper>
  )
}
