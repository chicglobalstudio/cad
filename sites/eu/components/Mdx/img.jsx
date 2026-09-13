/**
 * Image component with figure/caption support
 */
export const Img = ({ src, alt, title, ...props }) => (
  <figure className="prose">
    <img src={src} alt={alt} loading="lazy" {...props} />
    {(title || alt) && <figcaption>{title || alt}</figcaption>}
  </figure>
)
