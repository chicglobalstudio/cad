import frontmatter from 'prebuild/frontmatter-showcase.json' with { type: 'json' }
k
export const NewsletterPost = ({ children, ...props }) => {
  console.log(props)
  return children
}
