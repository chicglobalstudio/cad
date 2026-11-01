import { themes } from 'lib/themes.mjs'
// Hooks
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useLocation } from 'react-router'
import { useState, useContext } from 'react'
import { useTheme } from '@freesewing/react/hooks/useTheme'
// Context
import { ModalContext } from '@freesewing/react/context/Modal'
// Components
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { Link } from 'components/Link'
import {
  ThemeIcon,
  FreeSewingIcon,
  HelpIcon,
  MenuIcon,
  SearchIcon,
} from '@freesewing/react/components/Icon'
import { CodebergIcon } from '@freesewing/react/components/Icon'
import { Markdown } from '@freesewing/react/components/Markdown'
import { MainMobileMenu } from 'components/Navigation'

/**
 * A dropdown to pick the theme, wrapped in a NavbarButton
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {JSX.Element} props.children - The component children, will be rendered inside the page
 * @param {string} href - The href attribute for the linkt
 * @param {string} label - The link title
 * @param {function} [onClick=false] - A function for the onClick handler, will render a button if set
 * @param {string} [extraClasses=''] - Optional extra CSS classes to apply
 * @returns {JSX.Element}
 */
export const ThemePicker = () => {
  const { theme, setTheme } = useTheme()

  const className = `border-0 p-0 text-base text-center font-bold
    hover:cursor-pointer
    items-center rounded-b-lg grow-0 relative capitalize
    text-secondary hover:bg-accent hover:text-accent-content dropdown dropdown-end`

  return (
    <>
      <div className={className}>
        <div tabIndex={0} role="button" className="px-1 lg:px-3 xl:px-4 py-2 md:py-4">
          <ThemeIcon />
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content bg-base-200 rounded-box z-1 w-36 p-2 shadow-2xl flex flex-col gap-1"
        >
          {themes.map((themeName) => (
            <li key={themeName}>
              <button
                className="theme-controller btn btn-sm btn-primary w-full"
                disabled={theme === themeName}
                onClick={() => setTheme(themeName)}
              >
                {themeName}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

/**
 * A link/button styled to appear in the navbar
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {JSX.Element} props.children - The component children, will be rendered inside the page
 * @param {string} href - The href attribute for the linkt
 * @param {string} label - The link title
 * @param {function} [onClick=false] - A function for the onClick handler, will render a button if set
 * @param {string} [extraClasses=''] - Optional extra CSS classes to apply
 * @returns {JSX.Element}
 */
const NavbarButton = ({
  href,
  label,
  children,
  onClick = false,
  extraClasses = '',
  toggle = false,
  dense = false,
}) => {
  const { pathname } = useLocation()
  const active = pathname === href
  const className = `border-0 px-1 lg:px-3 xl:px-4 text-base text-center font-bold
    hover:cursor-pointer
    items-center rounded-b-lg grow-0 relative capitalize ${extraClasses}
    ${dense ? 'py-0' : 'py-2 md:py-4'}
    ${
      active
        ? 'bg-primary bg-opacity-30 text-primary-content bold '
        : toggle
          ? 'text-secondary hover:bg-accent hover:text-accent-content'
          : 'text-base-content hover:bg-primary hover:text-primary-content'
    }`

  return onClick ? (
    <button {...{ onClick, className }} title={label}>
      {children}
    </button>
  ) : (
    <Link {...{ href, className }} title={label}>
      {children}
    </Link>
  )
}

/**
 * The Morio page header, including navigation
 *
 * Note that we use a single breakpoint: XL
 *  - Below that: Mobile view
 *  - Above that: Desktop view
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {string} props.theme - The name of the current theme (light or dark)
 * @param {function} props.toggleTheme - A method to toggle the current theme
 *
 * @param {JSX.Element} props.children - The component children, will be rendered inside the page
 * @returns {JSX.Element}
 */
export const Header = () => {
  const { theme, toggleTheme } = useTheme()
  const { account } = useAccount()
  const { setModal } = useContext(ModalContext)

  return (
    <header className="w-full" id="top">
      {/* Mobile Header */}
      <div className="m-auto pb-2 p-4 md:px-8 lg:hidden">
        <div className="p-0 flex flex-row gap-4 justify-between items-center">
          <button
            className="hover:cursor-pointer hover:text-secondary"
            onClick={() =>
              setModal(
                <ModalWrapper keepOpenOnClick aside>
                  <MainMobileMenu />
                </ModalWrapper>
              )
            }
          >
            <MenuIcon />
          </button>

          <Link
            href="/"
            label="Home"
            title="Home"
            className="text-current hover:text-secondary flex flex-row gap-2 items-center"
          >
            <span className="font-black text-xl tracking-tighter">FreeSewing</span>
          </Link>
          <div className="grow items-center justify-center flex flex-row">
            <Link href="/" label="Home" title="Home" className="text-base-content">
              <FreeSewingIcon className="h-8" />
            </Link>
          </div>
          <Link
            href="/sitemap"
            label="Search"
            title="Search"
            className="text-current hover:text-secondary flex flex-row gap-2 items-center"
          >
            <SearchIcon />
          </Link>
          <Link
            href="/support"
            label="Support"
            title="Support"
            className="text-current hover:text-secondary flex flex-row gap-2 items-center"
          >
            <HelpIcon />
          </Link>
          <ThemePicker themes={themes} />
        </div>
      </div>
      {/* Desktop Header */}
      <div className="m-auto p-2 py-0 lg:px-8 hidden lg:block">
        <div className="p-0 flex flex-row gap-0 justify-between items-center">
          <Link
            href="/"
            label="Home"
            title="Home"
            className="text-current hover:text-secondary flex flex-row gap-2 items-center"
          >
            <FreeSewingIcon className="h-6 hidden 2xl:block" shadow />
            <span className="font-black text-xl tracking-tighter">FreeSewing</span>
          </Link>
          <div className="lg:px-2 flex flex-row items-start justify-between w-full max-w-6xl mx-auto">
            <div className="grow pl-4 justify-start flex flex-row">
              <NavbarButton href="/designs" label="Designs">
                Designs
              </NavbarButton>
              <NavbarButton href="/docs" label="Documentation">
                Documentation
              </NavbarButton>
              <NavbarButton href="/showcase" label="Showcase">
                Showcase
              </NavbarButton>
              <NavbarButton href="/blog" label="Blog">
                Blog
              </NavbarButton>
              <NavbarButton href="/editor" label="Editor">
                Editor
              </NavbarButton>
            </div>
            <div className="flex flex-row">
              <NavbarButton
                href={account?.username ? '/account' : '/signin'}
                label={account?.username ? 'Your Account' : 'Sign In'}
              >
                {account?.username ? 'Your Account' : 'Sign In'}
              </NavbarButton>
              <NavbarButton
                href="https://forum.freesewing.eu/"
                label="FreeSewing Forum"
                target="_BLANK"
                extraClasses="hidden xl:block"
              >
                Forum
              </NavbarButton>
            </div>
          </div>
          <ThemePicker themes={themes} />
          <NavbarButton href="/sitemap" label="Find pages">
            <SearchIcon />
          </NavbarButton>
          <NavbarButton href="/support" label="Get help">
            <HelpIcon />
          </NavbarButton>
          <NavbarButton
            href="https://codeberg.org/freesewing/freesewing"
            label="Source code on Codeberg"
          >
            <CodebergIcon />
          </NavbarButton>
        </div>
      </div>
    </header>
  )
}
