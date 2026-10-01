import frontmatter from 'prebuild/frontmatter-newsletter.json' with { type: 'json' }

export const NewsletterPost = ({ children, ...props }) => <div className="prose">{children}</div>
