// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
import { ModalContext } from '@freesewing/react/context/Modal'
import { useWindowScrollPosition } from '@n8tb1t/use-scroll-position'
// Hooks
import { useContext, useEffect, useState } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useTheme } from '@freesewing/react/hooks/useTheme'
import { usePath } from 'hooks/usePath'
// Components
import { Helmet } from 'react-helmet'
import { DefaultLayout } from './layouts.jsx'
import { RightIcon, NarrowIcon, UpIcon, WideIcon } from '@freesewing/react/components/Icon'
import { Breadcrumbs } from 'components/Navigation'
import { Header } from './header.jsx'
import { Footer } from './footer.jsx'

const DesktopToc = ({ toc }) =>
  toc && toc.length > 1 ? (
    <div className="hidden lg:block float-right border border-base-content/20 p-0 rounded-lg shadow sticky top-8 bg-base-100 z-2 ml-4 mb-4 w-full max-w-xs">
      <div className="prose font-bold bg-base-content/10 rounded-t-lg p-2 px-4">On this page</div>
      <div className="max-w-sm p-4 pl-2 pr-4">
        <InnerToc toc={toc} />
      </div>
    </div>
  ) : null

const MobileToc = ({ toc }) =>
  toc && toc.length > 1 ? (
    <details className="dropdown w-full lg:hidden border border-base-content/20 p-0 rounded-lg shadow bg-base-100 my-4 group">
      <summary className="flex p-0 font-bold m-0 w-full hover:bg-base-content/10 hover:cursor-pointer group-open:bg-base-content/10">
        <div className="flex flex-row gap-2 items-center p-2 group-open:p-2 font-bold">
          <RightIcon
            className="w-4 h-4 transition-transform group-open:rotate-90 shrink-0"
            stroke={3}
          />
          On this page
        </div>
      </summary>
      <div className="p-2">
        <InnerToc toc={toc} />
      </div>
    </details>
  ) : null

const InnerToc = ({ toc }) =>
  toc ? (
    <ul className="list list-disc list-inside ml-2">
      {toc.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className="text-secondary hover:underline hover:decoration-2">
            {item.title}
          </a>
          <InnerToc toc={item.children} />
        </li>
      ))}
    </ul>
  ) : null

export const ContentWrapper = ({
  Icon,
  wide = false,
  children = null,
  frontmatter = {},
  toc = [],
  ...extraProps
}) => {
  const [showWide, setShowWide] = useState(wide)
  const wClass = showWide ? 'max-w-screen' : 'max-w-4xl'

  return (
    <div className="px-4 pb-4 xl:px-8 w-full">
      <div className={`flex flex-row items-start justify-between ${wClass}`}>
        <Breadcrumbs title={frontmatter.title} {...extraProps} />
        <button
          className="btn btn-ghost btn-sm hidden xl:block"
          onClick={() => setShowWide(!showWide)}
          title="Toggle between narrow and wide views"
        >
          {showWide ? <NarrowIcon /> : <WideIcon />}
        </button>
      </div>
      <h1 className={`prose flex justify-between ${wClass}`}>
        {frontmatter.title}
        <div className="hidden xl:block">
          {typeof Icon === 'function' ? <Icon className="w-16 h-16" /> : Icon}
        </div>
      </h1>
      <MobileToc toc={toc} />
      <DesktopToc toc={toc} />
      <div className={wClass}>{children}</div>
    </div>
  )
}

/*
 * This React component should wrap all pages
 */
export const PageWrapper = ({
  children = [],
  footer = true,
  header = true,
  layout = DefaultLayout,
  withoutContentWrapper = false,
  limitMaxWidth = true,
  frontmatter = {},
  toc = [],
  ...props
}) => {
  console.log({ props, frontmatter, toc })
  /*
   * Contexts that are provided to all pages
   * - Modal: Simple access to modal window
   * - Loading: Simple access to loading indicator
   */
  const { modalContent } = useContext(ModalContext)
  const { LoadingStatus } = useContext(LoadingStatusContext)

  /*
   * Load the account so signing out forces a rerender
   */
  const { account, setAccount, logout } = useAccount()

  /*
   * Grab the path so we can link to the correct open graph image
   */
  const { path } = usePath()

  /*
   * This forces a re-render upon initial bootstrap of the app
   * This is needed to avoid hydration errors because theme can't be set reliably in SSR
   */
  const { theme, toggleTheme } = useTheme()
  const [currentTheme, setCurrentTheme] = useState()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    if (currentTheme !== theme) {
      setCurrentTheme(theme)
    }
  }, [currentTheme, theme])

  // Add scroll-to-top button when scrolled
  useWindowScrollPosition(
    ({ currPos }) => {
      if (!scrolled && currPos.y > 300) setScrolled(true)
      else if (scrolled && currPos.y < 300) setScrolled(false)
    },
    [scrolled]
  )
  /*
   * Make layout prop into a (uppercase) component
   */
  const Layout = layout

  /*
   * Wrap children in ContentWrapper by default
   */
  const content = withoutContentWrapper ? (
    children
  ) : (
    <ContentWrapper frontmatter={frontmatter} toc={toc} {...props}>
      {children}
    </ContentWrapper>
  )

  const extraStyle = {}
  if (limitMaxWidth) extraStyle.maxWidth = '1800px'

  /*
   * Return wrapper
   */
  return (
    <div
      data-theme={currentTheme} // This facilitates CSS selectors
      key={currentTheme} // This forces the data-theme update
      className="bg-base-100 min-h-screen"
    >
      <Helmet>
        <title>{props.title || 'FreeSewing'}</title>
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://freesewing.dev/" />
        <meta property="og:site_name" content="FreeSewing.dev" />
        <meta property="og:title" content="FreeSewing.dev" />
        <meta property="og:description" content={props.title || 'FreeSewing'} />
        <meta property="og:image" content={`https://freesewing.dev/img/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={props.title || 'FreeSewing'} />
        <meta property="og:locale" content="en_GB" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="FreeSewing.dev" />
        <meta
          property="twitter:description"
          content="FreeSewing is open source software to generate bespoke sewing patterns, loved by home sewers and fashion entrepreneurs alike."
        />
        <meta name="twitter:image" content={`https://fresewing.dev/img/og.png`} />
        <meta
          property="description"
          content="FreeSewing is open source software to generate bespoke sewing patterns, loved by home sewers and fashion entrepreneurs alike."
        />
        <link rel="canonical" href="https://freesewing.dev/" />
      </Helmet>
      <LoadingStatus />
      <div
        className="flex flex-col justify-between bg-base-100 w-full mx-auto overflow-clip"
        style={extraStyle}
      >
        {header && <Header {...{ theme, toggleTheme }} />}
        <main className={`bg-base-100 grow ${header ? 'xl:mt-2' : ''}`}>
          {Layout ? (
            <Layout {...props} role={account?.role}>
              {content}
            </Layout>
          ) : (
            content
          )}
        </main>
      </div>
      {footer && <Footer />}
      {typeof modalContent === 'function' ? modalContent() : modalContent}
      {scrolled ? (
        <button
          className="btn btn-accent btn-sm xl:btn-lg -mt-2 lg:-mt-3 btn-base-100 fixed top-0 right-8 drop-shadow rounded-lg pt-1 xl:pt-3 hover:bg-accent"
          title="Scroll to top"
          onClick={() => {
            console.log('scroll')
            window.scrollTo(0, 10)
          }}
        >
          <UpIcon stroke={3} />
        </button>
      ) : null}
    </div>
  )
}
