// Dependencies
import { orderBy } from '@freesewing/utils'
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
  NewsletterIcon,
} from '@freesewing/react/components/Icon'
import { SiteTreeNav } from './sitetree.jsx'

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
export const MainMenu = () =>
  Object.entries(siteTree)
    .filter(([path, page]) => ['designs', 'docs', 'showcase', 'blog', 'editor'].includes(path))
    .map(([path, page]) => <MainMenuTopLevelItem page={page} key={path} />)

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
