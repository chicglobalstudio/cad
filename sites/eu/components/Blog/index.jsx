import frontmatter from 'prebuild/frontmatter-blog.json' with { type: 'json' }

export const BlogPost = ({ children, ...props }) => {
  console.log(props)
  return children
}
