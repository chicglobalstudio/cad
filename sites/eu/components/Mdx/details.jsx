/**
 * Details/summary
 */
export const Details = ({ children, summary, ...props }) => (
  <details className="my-4 border border-base-300 rounded tw:p-2" {...props}>
    {children}
  </details>
)
