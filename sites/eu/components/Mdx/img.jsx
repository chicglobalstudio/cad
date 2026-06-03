import React from 'react'
export default function Img({ src, alt, title, ...props }) {
  return (
    <figure className="mdx">
      <img src={src} alt={alt} loading="lazy" {...props} />
      {(title || alt) && <figcaption className="mdx">{title || alt}</figcaption>}
    </figure>
  )
}
