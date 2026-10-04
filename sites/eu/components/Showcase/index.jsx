// Dependencies
import frontmatter from 'prebuild/frontmatter-showcase.json' with { type: 'json' }
import { tags } from 'prebuild/showcase-tags.mjs'
import { imageStaticUrl } from '@freesewing/utils'
// Components
import { TimeAgo } from '@freesewing/react/components/Time'
import { PostByline } from 'components/Post'
import { Link } from 'components/Link'
import { Popout } from '@freesewing/react/components/Popout'
import { ShowcaseIcon } from '@freesewing/react/components/Icon'
import { MdxWrapper } from '../Mdx/index.jsx'

export const ShowcasePost = ({ children, ...props }) => {
  const meta = frontmatter[props.path]
  const img = imageStaticUrl({ type: 'showcase', id: props.path.split('/').pop() })

  return (
    <MdxWrapper>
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
        <ShowcaseFeaturedDesigns tags={meta.tags} />
        <SubmitShowcaseInvite />
      </article>
    </MdxWrapper>
  )
}

export const ShowcaseFeaturedDesigns = ({ tags }) => (
  <Popout type="related" title="Featured FreeSewing Designs" compact>
    <div className="flex flex-row flex-wrap gap-1">
      {[...tags].sort().map((tag) => (
        <Link key={tag} href={`/showcase/tags/${tag}`}>
          <span className="badge badge-secondary capitalize font-bold">{tag}</span>
        </Link>
      ))}
    </div>
  </Popout>
)

export const ShowcaseTags = () => (
  <div className="my-4">
    <h6 className="prose">Browse by design</h6>
    <div className="flex flex-row flex-wrap gap-0.5 items-center justify-start">
      {[...tags].sort().map((tag) => (
        <Link key={tag} href={`/showcase/tags/${tag}`}>
          <span className="capitalize badge badge-secondary font-bold">{tag}</span>
        </Link>
      ))}
    </div>
  </div>
)

export const SubmitShowcaseInvite = () => (
  <Popout type="tip" title="Share your makes with the FreeSewing community">
    <p>
      Did you make something based on a FreeSewing pattern? You can share your make by submitting it
      for inclusion in our showcase list.
    </p>
    <p>
      <Link href="/add/showcase" className="btn btn-lg btn-primary mt-4">
        <ShowcaseIcon />
        <span className="px-1" />
        Submit Showcase
      </Link>
    </p>
  </Popout>
)
