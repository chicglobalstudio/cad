// Dependencies
import { orderBy, imageStaticUrl } from '@freesewing/utils'
import { showcaseTimeline } from 'prebuild/sitetree-showcase.mjs'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { PostByline } from 'components/Post'
import { ShowcaseTags } from 'components/Showcase'
import { ShowcaseIcon } from '@freesewing/react/components/Icon'
import { ImageCard, CardGrid } from '@freesewing/react/components/Card'
import { TimeAgo } from '@freesewing/react/components/Time'

export default function ShowcaseListPage({ page = 1 }) {
  const perPage = 20 // Amount of posts per page
  const allPosts = orderBy(Object.values(showcaseTimeline), 'date', 'desc')
  const pagePosts = allPosts.slice((page - 1) * perPage, page * perPage)

  const pages = []
  for (let i = 1; i <= Math.ceil(allPosts.length / perPage); i++) pages.push(i)

  return (
    <PageWrapper title="FreeSewing Showcase" Icon={ShowcaseIcon} wide>
      <ShowcaseTags />
      <CardGrid>
        {pagePosts.map((post) => (
          <ImageCard
            key={post.path}
            title={post.title}
            href={post.path}
            img={imageStaticUrl({ type: 'showcase', id: post.path.split('/').pop() })}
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
              href={`/showcase/page/${i}`}
              className="btn btn-sm btn-secondary btn-disabled"
            >
              {i}
            </Link>
          ) : (
            <Link
              key={i}
              href={`/showcase/page/${i}`}
              className="btn btn-sm btn-secondary btn-outline"
            >
              {i}
            </Link>
          )
        )}
      </div>
    </PageWrapper>
  )
}
