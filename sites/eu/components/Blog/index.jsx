// Dependencies
import frontmatter from 'prebuild/frontmatter-blog.json' with { type: 'json' }
import { imageStaticUrl } from '@freesewing/utils'
// Components
import { TimeAgo } from '@freesewing/react/components/Time'
import { PostByline } from 'components/Post'
import { Link } from 'components/Link'
import { MdxWrapper } from 'components/Mdx'

export const BlogPost = ({ children, ...props }) => {
  const meta = frontmatter[props.path]
  const img = imageStaticUrl({ type: 'blog', id: props.path.split('/').pop() })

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
      </article>
    </MdxWrapper>
  )
}
