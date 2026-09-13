// Dependencies
import { orderBy, imageStaticUrl } from '@freesewing/utils'
import { showcaseTimeline } from 'prebuild/sitetree-showcase.mjs'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { PostByline } from 'components/Post'
import { ShowcaseTags, SubmitShowcaseInvite } from 'components/Showcase'
import { ShowcaseIcon } from '@freesewing/react/components/Icon'
import { TimeAgo } from '@freesewing/react/components/Time'
import { Popout } from '@freesewing/react/components/Popout'

export default function ShowcaseListPage({ page = 1 }) {
  const perPage = 20 // Amount of posts per page
  const allPosts = orderBy(Object.values(showcaseTimeline), 'date', 'desc')
  const pagePosts = allPosts.slice((page - 1) * perPage, page * perPage)

  const pages = []
  for (let i = 1; i <= Math.ceil(allPosts.length / perPage); i++) pages.push(i)

  return (
    <PageWrapper title="FreeSewing Showcase" Icon={ShowcaseIcon} wide>
      <SubmitShowcaseInvite />
      <ShowcaseTags />
      <div className="flex flex-row flex-wrap items-center gap-2 justify-start items-stretch">
        {pagePosts.map((post) => (
          <Link
            key={post.path}
            href={post.path}
            title={post.title}
            className={`card bg-base-100 w-96 rounded drop-shadow hover:bg-secondary/20`}
          >
            <div
              className="w-full md:w-96 md:h-96 rounded"
              style={{
                backgroundImage: `url(${imageStaticUrl({ type: 'showcase', id: post.path.split('/').pop() })}`,
                backgroundSize: 'cover',
              }}
            ></div>
            <div className="p-1 text-center">
              <span className="text-lg font-bold">{post.title}</span>
              <div className="text-center italic">
                <PostByline post={post} noLinks />
              </div>
            </div>
          </Link>
        ))}
      </div>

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
      <SubmitShowcaseInvite />
    </PageWrapper>
  )
}
