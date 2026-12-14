// components
import { WarningIcon } from '@freesewing/react/components/Icon'

// This is here so we can swap dynamically between Link and Button
const Button = (props) => (
  <button {...props} className={`${props.className} text-left`}>
    {props.children}
  </button>
)

export const Card = ({ Link, desc = '', width = 'w-96', extraClasses = '', ...aProps }) => {
  if (Link === false) Link = RegularLink
  const Component = aProps.onClick ? Button : Link

  return (
    <Component
      className={`${width} border px-4 pb-4 rounded shadow hover:bg-secondary hover:bg-opacity-20 flex flex-col hover:bg-error opacity-50 ${extraClasses}`}
      {...aProps}
    >
      <CardTitle {...aProps} />
      <p className="grow">{desc}</p>
    </Component>
  )
}

export const CardGrid = ({ children }) => (
  <div className="flex flex-row flex-wrap items-center gap-4 justify-start items-stretch">
    {children}
  </div>
)

export const CardTitle = ({ title = '', Icon = WarningIcon, titleR = false }) => (
  <h3 className="capitalize text-base-content flex flex-row gap-6 items-center justify-between text-2xl">
    <div className="shrink-0 grow-0">
      <Icon className="w-8 h-8 text-primary" />
    </div>
    <span className="shrink-0 grow">{title}</span>
    {titleR ? <div className="badge badge-primary">{titleR}</div> : null}
  </h3>
)

export const ImageCard = ({
  Link,
  img,
  title = '',
  alt = '',
  desc = '',
  width = 'w-96',
  extraClasses = '',
  ...aProps
}) => {
  if (Link === false) Link = RegularLink

  return (
    <Link className={`card bg-secondary/10 ${width} drop-shadow hover:bg-secondary/20`} {...aProps}>
      <figure>
        <img src={img} alt={alt} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        {desc ? <p>{desc}</p> : null}
      </div>
    </Link>
  )
}

/*
 * People can pass in a custom Link component,
 * which is useful when using one from your framework.
 * If not, we use a regular a tag
 */
const RegularLink = ({ href, children }) => <a href={href}>{children}</a>
