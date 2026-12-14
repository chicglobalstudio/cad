import React from 'react'

/**
 * A component to render breadcrumbs
 *
 * This is a pure render component, you need to pass in the data.
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @param {array} [props.crumbs = []] - The crumbs, an array with objects with href & label properties
 * @returns {JSX.Element}
 */
export const Breadcrumbs = ({ crumbs = [], Link = false }) => {
  if (Link === false) Link = RegularLink

  return (
    <div className="p-0">
      <ul className="flex flex-row flex-wrap items-top m-0 py-4" style={{ paddingLeft: 0 }}>
        <li className="inline">
          <Link href="/">
            <b>Home</b>
          </Link>
        </li>
        <Spacer />
        {crumbs.map((crumb, i) => i === crumbs.length - 1
          ? <li key={i} className="inline">{crumb.label}</li>
          : (
            <React.Fragment key={i}>
              <li className="inline">
                <Link href={crumb.href}>{crumb.label}</Link>
              </li>
              <li className="inline">
                <Spacer />
              </li>
            </React.Fragment>
          )
        )}
      </ul>
    </div>
  )
}

/*
 * People can pass in a custom Link component,
 * which is useful when using one from your framework.
 * If not, we use a regular a tag
 */
const RegularLink = ({ href, children }) => <a href={href}>{children}</a>

/*
 * This goes between breadcrumbs
 */
const Spacer = () => <li className="inline px-2">&raquo;</li>
