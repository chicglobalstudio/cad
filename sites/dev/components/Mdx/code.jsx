/**
 * Code block — wraps in pre/code with styling
 */
export const Code = ({ children, className, ...props }) => (
  <code className={`${className || ''} bg-base-200 rounded px-1 py-0.5 text-sm`} {...props}>
    {children}
  </code>
)
