// Dependencies
import { orderBy, imageStaticUrl } from '@freesewing/utils'
import { blogTimeline } from 'prebuild/sitetree-blog.mjs'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { PostByline } from 'components/Post'
import { RssIcon } from '@freesewing/react/components/Icon'
import { ImageCard, CardGrid } from '@freesewing/react/components/Card'

export default function BlogListPage({ page = 1 }) {
  const perPage = 20 // Amount of posts per page
  const allPosts = orderBy(Object.values(blogTimeline), 'date', 'desc')
  const pagePosts = allPosts.slice((page - 1) * perPage, page * perPage)

  const pages = []
  for (let i = 1; i <= Math.ceil(allPosts.length / perPage); i++) pages.push(i)

  return (
    <PageWrapper title="FreeSewing Blog" Icon={RssIcon} wide>
      <CardGrid>
        {pagePosts.map((post) => (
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

      <div className="flex flex-row flex-wrap gap-2 items-center mt-4 justify-center mx-8">
        {pages.map((i) =>
          i === page ? (
            <Link
              key={i}
              href={`/blog/page/${i}`}
              className="btn btn-sm btn-secondary btn-disabled"
            >
              {i}
            </Link>
          ) : (
            <Link key={i} href={`/blog/page/${i}`} className="btn btn-sm btn-secondary btn-outline">
              {i}
            </Link>
          )
        )}
      </div>
    </PageWrapper>
  )
}
