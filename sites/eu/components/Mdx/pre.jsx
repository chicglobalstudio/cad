/**
 * Pre block for fenced code
 */
export const Pre = ({ children, ...props }) => (
  <pre
    className="tw:bg-base-300 tw:rounded tw:p-4 tw:overflow-x-auto tw:text-sm tw:my-4"
    {...props}
  >
    {children}
  </pre>
)
