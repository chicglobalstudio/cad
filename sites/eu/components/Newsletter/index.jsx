import frontmatter from 'prebuild/frontmatter-newsletter.json' with { type: 'json' }

export const NewsletterPost = ({ children, ...props }) => {
  console.log(props)
  return children
}
