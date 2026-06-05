import frontmatter from 'prebuild/frontmatter-blog.json' with { type: 'json' }
import { imageStaticUrl } from '@freesewing/utils'
import { TimeAgo } from '@freesewing/react/components/Time'

export const BlogPost = ({ children, ...props }) => {
  const meta = frontmatter[props.path]
  const img = imageStaticUrl({ type: 'blog', id: props.path.split('/').pop() })

  return (
    <article>
      <div className="text-sm italic flex flex-row justify-end px-2">
        Written <TimeAgo iso={new Date(meta.date).toISOString()} /> by {meta.authors} (FIXME)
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
