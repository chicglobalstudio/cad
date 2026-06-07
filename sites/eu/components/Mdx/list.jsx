/**
 * Prose fixes: styled ul and ol
 */
export const Ul = ({ children, ...props }) => (
  <ul className="list list-inside list-disc ml-2" {...props}>
    {children}
  </ul>
)

export const Ol = ({ children, ...props }) => (
  <ul className="list list-inside list-decimal ml-2" {...props}>
    {children}
  </ul>
)

export const Li = ({ children, ...props }) => (
  <li className="my-1" {...props}>
    {children}
  </li>
)
