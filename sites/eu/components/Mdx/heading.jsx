/**
 * Heading with anchor link
 */
export const Heading = ({ as: Tag = 'h2', id, children, ...props }) => {
  if (!id) return <Tag {...props}>{children}</Tag>
  return (
    <Tag id={id} {...props}>
      <a href={`#${id}`} className="tw:no-underline tw:hover:underline">
        {children}
      </a>
    </Tag>
  )
}
