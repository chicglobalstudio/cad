import React from 'react'

/*
 * For visual consistency, classnames here should be kept in-sync with the CSS
 * of the FreeSewing.eu website.
 */

/**
 * A component to renderd a styled H1 tag.
 *
 * Because of the TailwindCSS reset, common tags are unstyled.
 * When you need to render a H1 tag outside of a context where it is
 * automatically styled (such as inside markdown) you can use this.
 * Alternatively, you can wrap your content in div.prose which will apply the
 * styles in CSS.
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.element} props.children - The component children
 * @returns {JSX.Element}
 */
export const H1 = ({ children }) => (
  <h1 className="text-4xl pt-2 pb-2 xl:pt-5 xl:pb-4 font-black tracking-tight lg:text-6xl">
    {children}
  </h1>
)

/**
 * A component to renderd a styled H2 tag.
 *
 * Because of the TailwindCSS reset, common tags are unstyled.
 * When you need to render a H2 tag outside of a context where it is
 * automatically styled (such as inside markdown) you can use this.
 * Alternatively, you can wrap your content in div.prose which will apply the
 * styles in CSS.
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.element} props.children - The component children
 * @returns {JSX.Element}
 */
export const H2 = ({ children }) => (
  <h2 className="text-3xl pt-4 pb-3 font-black m-0 tracking-tight lg:text-4xl">{children}</h2>
)

/**
 * A component to renderd a styled H3 tag.
 *
 * Because of the TailwindCSS reset, common tags are unstyled.
 * When you need to render a H3 tag outside of a context where it is
 * automatically styled (such as inside markdown) you can use this.
 * Alternatively, you can wrap your content in div.prose which will apply the
 * styles in CSS.
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.element} props.children - The component children
 * @returns {JSX.Element}
 */
export const H3 = ({ children }) => (
  <h3 className="text-2xl pt-3 pb-2 font-extrabold tracking-tight m-0 lg:text-3xl">{children}</h3>
)

/**
 * A component to renderd a styled H4 tag.
 *
 * Because of the TailwindCSS reset, common tags are unstyled.
 * When you need to render a H4 tag outside of a context where it is
 * automatically styled (such as inside markdown) you can use this.
 * Alternatively, you can wrap your content in div.prose which will apply the
 * styles in CSS.
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.element} props.children - The component children
 * @returns {JSX.Element}
 */
export const H4 = ({ children }) => (
  <h4 className="text-xl pt-2 pb-1 font-bold m-0 tracking-tight lg:text-2xl">{children}</h4>
)

/**
 * A component to renderd a styled H5 tag.
 *
 * Because of the TailwindCSS reset, common tags are unstyled.
 * When you need to render a H5 tag outside of a context where it is
 * automatically styled (such as inside markdown) you can use this.
 * Alternatively, you can wrap your content in div.prose which will apply the
 * styles in CSS.
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.element} props.children - The component children
 * @returns {JSX.Element}
 */
export const H5 = ({ children }) => (
  <h5 className="text-lg py-1 font-semibold m-0 tracking-tight lg:text-xl">{children}</h5>
)

/**
 * A component to renderd a styled H6 tag.
 *
 * Because of the TailwindCSS reset, common tags are unstyled.
 * When you need to render a H6 tag outside of a context where it is
 * automatically styled (such as inside markdown) you can use this.
 * Alternatively, you can wrap your content in div.prose which will apply the
 * styles in CSS.
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.element} props.children - The component children
 * @returns {JSX.Element}
 */
export const H6 = ({ children }) => (
  <h6 className="text-base py-1 font-medium italic m-0 tracking-tight lg:text-lg">{children}</h6>
)
