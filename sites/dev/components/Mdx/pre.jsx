import { Highlight } from '@freesewing/react/components/Highlight'

export function Pre({ children, 'data-title': title, ...props }) {
  return (
    <Highlight {...props} title={title} noReact>
      {children}
    </Highlight>
  )
}
