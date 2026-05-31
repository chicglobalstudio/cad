import showcaseFM from 'prebuild/frontmatter-blog.json' with { type: 'json' }

export const NewsletterPost = ({ children, ...props }) => {
  console.log(props)
  return children
}
