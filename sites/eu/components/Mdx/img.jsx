/**
 * Image component with figure/caption support
 */
export const Img = ({ src, alt, title, ...props }) => (
  <figure className="mdx">
    <img src={src} alt={alt} loading="lazy" {...props} />
    {(title || alt) && <figcaption className="mdx">{title || alt}</figcaption>}
  </figure>
)
