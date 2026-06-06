// Dependencies
import frontmatter from 'prebuild/frontmatter-showcase.json' with { type: 'json' }
import { tags } from 'prebuild/showcase-tags.mjs'
import { imageStaticUrl } from '@freesewing/utils'
// Components
import { TimeAgo } from '@freesewing/react/components/Time'
import { PostByline } from 'components/Post'
import { Link } from 'components/Link'

export const ShowcasePost = ({ children, ...props }) => {
  const meta = frontmatter[props.path]
  const img = imageStaticUrl({ type: 'showcase', id: props.path.split('/').pop() })

  return (
    <article>
      <div className="text-sm italic px-2 text-right">
        <PostByline post={meta} />
      </div>
      <figure>
        <img src={img} className="w-full rounded shadow-lg" />
        <figcaption className="text-center italic text-sm mt-2 mb-4">{meta.caption}</figcaption>
      </figure>
      <section className="prose" id="post-content">
        {children}
      </section>
    </article>
  )
}

export const ShowcaseTags = () => (
  <div className="flex flex-col items-start justify-center my-8 border border-l-8 border-y-0 border-r-0 border-secondary p-4">
    <b className="px-1 text-lg">Browse by design</b>
    <div className="flex flex-row flex-wrap gap1 items-center justify-start">
      {[...tags].sort().map((tag) => (
        <Link key={tag} href={`/showcase/tags/${tag}`}>
          <b className="capitalize px-1">{tag}</b>
        </Link>
      ))}
    </div>
  </div>
)
