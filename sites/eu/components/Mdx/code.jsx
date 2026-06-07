/**
 * Code block — wraps in pre/code with styling
 */
export const Code = ({ children, className, ...props }) => (
  <code
    className={`${className || ''} tw:bg-base-200 tw:rounded tw:px-1 tw:py-0.5 tw:text-sm`}
    {...props}
  >
    {children}
  </code>
)
