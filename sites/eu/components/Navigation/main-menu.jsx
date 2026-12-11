// Dependencies
import { orderBy } from '@freesewing/utils'
// Context
import { ModalContext } from '@freesewing/react/context/Modal'
// Hooks
import { useContext } from 'react'
import { usePath } from 'hooks/usePath'
// Components
import { Link } from 'components/Link'
import { SiteTreeNav, isActive } from './sitetree.jsx'
import { DocsIcon, FreeSewingIcon, HelpIcon, SearchIcon } from '@freesewing/react/components/Icon'

// Base classes for navigation links
const navClasses = [
  'w-full flex flex-row items-center px-4 py-2 rounded-r-lg',
  'lg:hover:bg-primary lg:hover:text-primary-content',
]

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
export const MainDesktopMenu = ({ tree }) =>
  orderBy(tree, 'order')
    .filter((page) => !page.hide_from_sidebar)
    .map((page) => <MainMenuTopLevelItem page={page} key={page.path} />)

/**
 * This is the MainMobileMenu component that renders the main navigation menu on mobile
 *
 * @component
 * @returns {JSX.Element}
 */
export const MainMobileMenu = ({ tree }) => {
  const { clearModal } = useContext(ModalContext)

  // When we click a link to navigate to a new page, close the modal
  const handleClick = (e) => {
    const link = e.target.closest('a')
    if (link) clearModal()
  }

  return (
    <div className="min-h-screen w-full" onClickCapture={handleClick}>
      <div className="flex flex-row items-center justify-between w-full mb-2">
        <Link
          href="/"
          label="Home"
          title="Home"
          className="text-current hover:text-secondary mb-4 block flex flex-row items-center gap-4"
        >
          <FreeSewingIcon className="h-8 w-8" />

          <span className="font-black text-2xl tracking-tighter">
            FreeSewing<span className="text-base-content/50 pl-1">.dev</span>
          </span>
        </Link>
      </div>
      <SiteTreeNav mainMenu altTree={tree} />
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
  if (active) {
    // We're in the current section, but is it this actual page?
    // Note that path is without the trailing slash
    if (path === page.path) {
      css.push('bg-primary bg-opacity-30 font-bold text-base-content')
    } else {
      css.push('text-base-content')
    }
  } else {
    css.push('text-base-content font-medium')
  }

  // Now return
  return (
    <details className="w-full" open={isActive(path, page.path)}>
      <summary
        className={`w-full flex items-center gap-1 cursor-pointer list-none py-0 hover:text-secondary px-0
        ${page.path === path ? 'border-secondary italic' : ''}
      `}
      >
        {/* We stop propagation here so clicking the link does not toggle the details tag */}
        <Link
          href={page.path}
          title={page.title}
          className={`${css.join(' ')}`}
          onClick={(e) => e.stopPropagation()}
        >
          <TitleSpan page={page} />
          <IconDiv page={page} />
        </Link>
      </summary>
      {page.children && Object.keys(page.children).length > 0 && active ? (
        <SiteTreeNav mainMenu altTree={page.children} />
      ) : null}
    </details>
  )
}

/**
 * Renders the icon of a main menu entry
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {object} props.page - The page object from the site structure tree
 * @returns {JSX.Element}
 */
const IconDiv = ({ page, stroke = 2 }) => (
  <div className="-mr-4 w-12 text-center flex items-center justify-center">
    <AutoPageIcon path={page.path} stroke={stroke} className="w-6 h-6 shrink-0 grow-0" />
  </div>
)

/**
 * Renders the title of a main menu entry
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {object} props.page - The page object from the site structure tree
 * @param {boolean} props.sub - True if it is a sub (second level) menu entry
 * @returns {JSX.Element}
 */
const TitleSpan = ({ page, sub = false }) => (
  <span className={`block grow text-left ${sub ? 'pl-4' : 'pl-0'}`}>{page.title}</span>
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
  if (path.startsWith('/guides')) return <DocsIcon {...props} />
  if (path.startsWith('/howtos')) return <HelpIcon {...props} />
  if (path.startsWith('/reference')) return <SearchIcon {...props} />
  if (path.startsWith('/tutorials')) return <DocsIcon {...props} />

  return <FreeSewingIcon {...props} />
}
