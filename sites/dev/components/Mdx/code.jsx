/**
 * Code block — wraps in pre/code with styling
 */
export const Code = ({ children, className = '', ...props }) => (
  <code className={className} {...props}>
    {children}
  </code>
)
