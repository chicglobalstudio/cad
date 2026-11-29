import { slugify } from '@freesewing/utils'
import { UpIcon } from '@freesewing/react/components/Icon'

/**
 * Heading with anchor link
 */
export const Heading = ({ as: Tag = 'h2', id, children, ...props }) => {
  const name = id || slugify(`${children}`)
  return (
    <Tag id={name} {...props} className="flex flex-row items-center justify-between gap-1">
      <a href={`#${name}`} name={name} className="anchor hover:text-secondary">
        {children}
      </a>
      <a href="#top" className="totop" title="Back to top">
        <UpIcon stroke={4} className="w-5 h-5 text-accent" />
      </a>
    </Tag>
  )
}
