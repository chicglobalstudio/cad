import { siteTree } from 'lib/sitetree.mjs'
// Hooks
import { usePath } from 'hooks/usePath'
// Components
import { Link } from 'components/Link'
import {
  DesignIcon,
  DocsIcon,
  FreeSewingIcon,
  OptionsIcon,
  RssIcon,
  ShowcaseIcon,
} from '@freesewing/react/components/Icon'

// Base classes for navigation links
const navClasses = [
  'w-full flex flex-row items-center px-4 py-2 rounded-r-lg',
  'lg:hover:bg-primary lg:hover:text-primary-content',
]

/**
 * This is the MainMenu component that renders the main navigation menu
 *
 * @component
 * @returns {JSX.Element}
 */
export const MainMenu = () =>
  Object.entries(siteTree).map(([path, page]) => <MainMenuTopLevelItem page={page} key={path} />)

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
    <>
      <Link href={page.path} title={page.title} className={css.join(' ')}>
        <TitleSpan page={page} />
        <IconDiv page={page} />
      </Link>
      {page.children && Object.keys(page.children).length > 0 && active
        ? Object.entries(page.children).map(([subPath, subPage]) => (
            <MainMenuSubLevelItem page={subPage} key={subPath} path={path} />
          ))
        : null}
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
 * @returns {JSX.Element}
 */
const MainMenuSubLevelItem = ({ page, path }) => {
  // Base style for our link
  const css = [...navClasses, 'italic text-base-content']
  // We're in the current section, but is it this actual page?
  if (path === page.path) {
    css.push('bg-primary bg-opacity-30 font-bold')
  } else {
    css.push('font-thin text-sm italic')
  }

  // Now return
  return (
    <Link href={page.path} title={page.title} className={css.join(' ')}>
      <TitleSpan page={page} sub />
      <IconDiv page={page} sub stroke={1.25} />
    </Link>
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
  if (path.startsWith('/designs')) return <DesignIcon {...props} />
  if (path.startsWith('/docs')) return <DocsIcon {...props} />
  if (path.startsWith('/showcase')) return <ShowcaseIcon {...props} />
  if (path.startsWith('/blog')) return <RssIcon {...props} />
  if (path.startsWith('/editor')) return <OptionsIcon {...props} />

  return <FreeSewingIcon {...props} />
}
