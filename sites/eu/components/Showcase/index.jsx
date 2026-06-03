import frontmatter from 'prebuild/frontmatter-showcase.json' with { type: 'json' }

export const ShowcasePost = ({ children, ...props }) => {
  console.log(props)
  return children
}
