import newsletterFM from 'prebuild/frontmatter-blog.json' with { type: 'json' }

export const ShowcasePost = ({ children, ...props }) => {
  console.log(props)
  return children
}
