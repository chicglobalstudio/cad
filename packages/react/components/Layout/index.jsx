import React from 'react'
import { Breadcrumbs } from '@freesewing/react/components/Breadcrumbs'
import { Link as DefaultLink } from '@freesewing/react/components/Link'

/**
 * This is the default layout, including title and breadcrumbs
 *
 * @component
 * @param {object} props - All component props
 * @param {function} [props.Link = false] - An optional framework specific Link component
 * @param {JSX.Element} [props.children = []] - The component children to render inside the layout
 * @param {array} [props.crumbs = []] - Data for the breadcrumbs, see Breadcrumbs
 * @param {string} props.title - The page title
 * @returns {JSX.Element}
 */
export const Layout = ({ children = [], crumbs = [], Link = false, title }) => {
  if (!Link) Link = DefaultLink

  return (
    <BaseLayout>
      <div className="max-w-xl w-full mx-auto">
        <Breadcrumbs {...{ crumbs, title, Link }} />
        <h1 className="break-words">{title}</h1>
        <div className="xl:pl-4">{children}</div>
      </div>
    </BaseLayout>
  )
}

/**
 * This is the base layout
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} [props.children = []] - The component children to render inside the layout
 * @returns {JSX.Element}
 */
export const BaseLayout = ({ children }) => (
  <div className="flex flex-row items-start w-full justify-between 2xl:px-36 xl:px-12 px-4 gap-0 lg:gap-4 xl:gap-8 3xl:gap-12">
    {children}
  </div>
)

/**
 * The left column of the base layout
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} [props.children = []] - The component children to render inside the layout
 * @returns {JSX.Element}
 */
export const BaseLayoutLeft = ({ children = [] }) => (
  <div className="max-w-96 w-1/4 hidden lg:block shrink-0 my-8 sticky top-4 max-h-screen overflow-scroll">
    {children}
  </div>
)

/**
 * The right column of the base layout
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} [props.children = []] - The component children to render inside the layout
 * @returns {JSX.Element}
 */
export const BaseLayoutRight = ({ children = [] }) => (
  <div className="max-w-96 w-1/4 hidden xl:block my-8 sticky top-2">{children}</div>
)

/**
 * The main column for prose (text like docs and so on)
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} [props.children = []] - The component children to render inside the layout
 * @param {boolean} [props.wide  false] - Set this to true to render a full-width prose layout
 * @returns {JSX.Element}
 */
export const BaseLayoutProse = ({ children = [], wide = false }) => (
  <div className={`grow w-full m-auto max-w-${wide ? 'full' : 'prose'} my-8`}>{children}</div>
)

/**
 * The central column for wide content (no max-width)
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} [props.children = []] - The component children to render inside the layout
 * @returns {JSX.Element}
 */
export const BaseLayoutWide = ({ children = [] }) => (
  <div className="grow w-full m-auto my-8 grow">{children}</div>
)

/**
 * A layout for pages that do their own title/layout, like the sign in page
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} [props.children = []] - The component children to render inside the layout
 * @returns {JSX.Element}
 */
export const NoTitleLayout = ({ children }) => {
  return (
    <BaseLayout>
      <div className="max-w-xl w-full mx-auto">
        <div>{children}</div>
      </div>
    </BaseLayout>
  )
}
