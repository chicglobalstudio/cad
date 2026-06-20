// Dependencies
import { orderBy } from '@freesewing/utils'
import { siteTree } from 'lib/sitetree.mjs'
import { themes } from 'lib/themes.mjs'
// Context
import { ModalContext } from '@freesewing/react/context/Modal'
// Hooks
import { useContext } from 'react'
import { usePath } from 'hooks/usePath'
import { useTheme } from '@freesewing/react/hooks/useTheme'
import { useAccount } from '@freesewing/react/hooks/useAccount'
// Components
import { Link } from 'components/Link'
import {
  DesignIcon,
  DocsIcon,
  FreeSewingIcon,
  OptionsIcon,
  RssIcon,
  ShowcaseIcon,
  NewsletterIcon,
  ThemeIcon,
  HelpIcon,
  CodebergIcon,
  ChatIcon,
} from '@freesewing/react/components/Icon'
import { SiteTreeNav } from './sitetree.jsx'

// Base classes for navigation links
const navClasses = [
  'w-full flex flex-row items-center px-4 py-2 rounded-r-lg',
  'lg:hover:bg-primary lg:hover:text-primary-content',
]

/**
 * A dropdown to pick the theme, wrapped in a button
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
  const { setModal } = useContext(ModalContext)

  return (
    <>
      <div className="hover:cursor-pointer dropdown dropdown-end btn-sm">
        <button tabIndex={0} role="button">
          <ThemeIcon />
        </button>
        <ul
          tabIndex="-1"
          className="dropdown-content bg-base-200 rounded-box z-1 w-36 p-2 shadow-2xl flex flex-col gap-1"
        >
          {themes.map((theme) => (
            <li key={theme}>
              <button
                className="theme-controller btn btn-sm btn-primary w-full"
                onClick={() => setTheme(theme)}
              >
                {theme}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

/**
 * This is the MainMenu component that renders the main navigation menu
 *
 * Note that we only allow a top-level entry for the following pages:
 *   - /designs
 *   - /docs
 *   - /showcase
 *   - /blog
 *   - /editor
 *
 * @component
 * @returns {JSX.Element}
 */
export const MainDesktopMenu = () =>
  Object.entries(siteTree)
    .filter(([path, page]) => ['designs', 'docs', 'showcase', 'blog', 'editor'].includes(path))
    .map(([path, page]) => <MainMenuTopLevelItem page={page} key={path} />)

export const MainMobileMenu = () => {
  const { account } = useAccount()
  const { clearModal } = useContext(ModalContext)
  // Create pruned tree for navigation
  const tree = {
    designs: siteTree.designs,
    docs: siteTree.docs,
    showcase: { ...siteTree.showcase, children: {} },
    blog: { ...siteTree.blog, children: {} },
    editor: siteTree.editor,
  }

  // When we click a link to navigate to a new page, close the modal
  const handleClick = (e) => {
    const link = e.target.closest('a')
    if (link) clearModal()
  }

  return (
    <div className="min-h-screen" onClickCapture={handleClick}>
      <div className="flex flex-row items-center justify-between w-full">
        <Link
          href="/"
          label="Home"
          title="Home"
          className="text-current hover:text-secondary mb-4 block"
        >
          <span className="font-black text-xl tracking-tighter">FreeSewing</span>
        </Link>
        <ThemePicker themes={themes} />
      </div>
      <SiteTreeNav mainMenu altTree={tree} />
      <div className="flex flex-col items-start p-0 mt-4 gap-1 mb-8">
        <Link className="btn btn-primary w-full" href={account.username ? '/account' : '/signin'}>
          {account.username ? 'Your Account' : 'Sign In'}
        </Link>
        <div className="grid grid-cols-3 gap-1 w-full">
          <a
            className="btn btn-secondary w-full flex flex-row items-center justify-between"
            href="https://forum.freesewing.eu/"
          >
            <ChatIcon /> Forum
          </a>
          <a
            href="https://codeberg.org/freesewing/freesewing"
            className="btn btn-secondary w-full flex flex-row items-center justify-between"
          >
            <HelpIcon /> Support
          </a>
          <Link
            href="/support"
            className="btn btn-secondary w-full flex flex-row items-center justify-between"
          >
            <CodebergIcon /> Code
          </Link>
        </div>
      </div>
    </div>
  )
}

/**
 * This renders the top-level links in the main menu
 *
 * @component
 * @param {object} props - All component props
 * @param {object} props.page - A page object from the site structure tree
 * @returns {JSX.Element}
 */
const MainMenuTopLevelItem = ({ page }) => {
  // Use path and pathname so we can style links based on the page context
  const { path, pathname } = usePath()

  // Base style for our link
  const css = [...navClasses]
  // Add specific classes based on context
  const active = pathname.split('/')[1] === page.section
  let current = false
  if (active) {
    // We're in the current section, but is it this actual page?
    // Note that path is without the trailing slash
    if (path === page.path) {
      current = true
      css.push('bg-primary bg-opacity-30 font-bold text-base-content')
    } else {
      css.push('text-base-content font-bold')
    }
  } else {
    css.push('text-base-content font-medium')
  }

  // Do not show children of posts pages in the sidebar
  const isPostPage =
    ['blog', 'showcase', 'newsletter'].filter((item) => path.startsWith(`/${item}`)).length > 0

  // Now return
  return (
    <>
      <Link href={page.path} title={page.title} className={css.join(' ')}>
        <TitleSpan {...{ page, active, current }} />
        <IconDiv {...{ page, active, current }} />
      </Link>
      {page.children && !isPostPage && Object.keys(page.children).length > 0 && active ? (
        <div className="text-sm w-full pl-2">
          <SiteTreeNav from={page.path} mainMenu />
        </div>
      ) : null}
    </>
  )
}

/**
 * This renders the sub-level links in the main menu
 *
 * @component
 * @param {object} props - All component props
 * @param {object} props.page - A page object from the site structure tree
 * @param {string} props.path - The result of withoutTrailingSlash(props.pathname)
 * @param {string} props.section - The section (top-level) we are in
 * @returns {JSX.Element}
 */
const MainMenuSubLevelItem = ({ page, path, active = false, section = '' }) => {
  // Base style for our link
  const css = [...navClasses, 'italic text-base-content']
  // We're in the current section, but is it this actual page?
  let current = false
  if (path === page.path) {
    current = true
    css.push('bg-primary/30 font-bold')
  } else {
    css.push('font-thin text-sm italic')
  }

  // Now return
  return (
    <>
      <Link href={page.path} title={page.title} className={css.join(' ')}>
        <TitleSpan {...{ active, current, page }} sub />
        <IconDiv {...{ active, current, page }} stroke={1.25} sub />
      </Link>
      {current && section === 'docs' ? (
        <div className="text-xs w-full pl-8 py-2">
          <SiteTreeNav from={page.path} mainMenu />
        </div>
      ) : null}
    </>
  )
}

/**
 * Renders the icon of a main menu entry
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {object} props.page - The page object from the site structure tree
 * @param {boolean} props.sub - True if it is a sub (second level) menu entry
 * @param {boolean} props.current - Whether this represents the current page
 * @param {number} props.stroke - The stroke value to use for the icon
 * @returns {JSX.Element}
 */
const IconDiv = ({ page, sub = false, current = false, active = false, stroke = 2 }) => (
  <div className="-mr-4 w-12 text-center flex items-center justify-center">
    <AutoPageIcon
      path={page.path}
      stroke={stroke}
      className={`${sub ? 'w-4 h-4 mr-4' : 'w-6 h-6'} shrink-0 grow-0
        ${current ? 'text-primary-content' : ''}
        ${active && !current ? 'text-secondary' : ''}`}
    />
  </div>
)

/**
 * Renders the title of a main menu entry
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {object} props.page - The page object from the site structure tree
 * @param {boolean} props.sub - True if it is a sub (second level) menu entry
 * @param {boolean} props.current - Whether this represents the current page
 * @returns {JSX.Element}
 */
const TitleSpan = ({ page, sub = false, current = false, active = false }) => (
  <span
    className={`block grow text-left ${sub ? 'pl-4 font-medium' : 'pl-0'} ${current ? 'text-primary-content' : ''} ${active ? 'italic' : ''}`}
  >
    {page.title}
  </span>
)

/**
 * AutoPageIcon - An icon that automatically attempts to pick the correct icon for a page
 *
 * @component
 * @param {object} props - All component props are passed through
 * @returns {JSX.Element}
 */
export const AutoPageIcon = ({ path, ...props }) => {
  if (path === '/') return <WrenchIcon {...props} />
  if (path.startsWith('/designs')) return <DesignIcon {...props} />
  if (path.startsWith('/docs')) return <DocsIcon {...props} />
  if (path.startsWith('/showcase')) return <ShowcaseIcon {...props} />
  if (path.startsWith('/blog')) return <RssIcon {...props} />
  if (path.startsWith('/editor')) return <OptionsIcon {...props} />
  if (path.startsWith('/newsletter')) return <NewsletterIcon {...props} />

  return <FreeSewingIcon {...props} />
}
