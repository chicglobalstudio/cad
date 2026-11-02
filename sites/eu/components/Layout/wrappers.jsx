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
//import { AuthWrapper } from 'components/Auth'
//import { MorioWordmark } from 'components/Brand'
import { NarrowIcon, UpIcon, WideIcon } from '@freesewing/react/components/Icon'
import { Breadcrumbs } from 'components/Navigation'
import { Header } from './header.jsx'
import { Footer } from './footer.jsx'

export const ContentWrapper = ({ title, Icon, wide = false, children = null, ...extraProps }) => {
  const [showWide, setShowWide] = useState(wide)
  const wClass = showWide ? 'max-w-screen' : 'max-w-4xl'

  return (
    <div className="px-4 pb-4 xl:px-8 w-full">
      <div className={`flex flex-row items-start justify-between ${wClass}`}>
        <Breadcrumbs title={title} {...extraProps} />
        <button
          className="btn btn-ghost btn-sm hidden xl:block"
          onClick={() => setShowWide(!showWide)}
          title="Toggle between narrow and wide views"
        >
          {showWide ? <NarrowIcon /> : <WideIcon />}
        </button>
      </div>
      <h1 className={`prose flex justify-between ${wClass}`}>
        {title}
        <div className="hidden xl:block">
          {typeof Icon === 'function' ? <Icon className="w-16 h-16" /> : Icon}
        </div>
      </h1>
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
  ...props
}) => {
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
    <ContentWrapper {...props}>{children}</ContentWrapper>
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
        <meta property="og:url" content="https://freesewing.eu/" />
        <meta property="og:site_name" content="FreeSewing.eu" />
        <meta property="og:title" content="FreeSewing.eu" />
        <meta property="og:description" content={props.title || 'FreeSewing'} />
        <meta property="og:image" content={`https://preview.freesewing.eu/og${path}.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={props.title || 'FreeSewing'} />
        <meta property="og:locale" content="en_GB" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="FreeSewing.eu" />
        <meta
          property="twitter:description"
          content="FreeSewing is open source software to generate bespoke sewing patterns, loved by home sewers and fashion entrepreneurs alike."
        />
        <meta name="twitter:image" content={`https://preview.freesewing.eu/og${path}.png`} />
        <meta
          property="description"
          content="FreeSewing is open source software to generate bespoke sewing patterns, loved by home sewers and fashion entrepreneurs alike."
        />
        <link rel="canonical" href="https://preview.freesewing.eu/" />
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
        {footer && <Footer />}
      </div>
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

export const PostWrapper = ({ children, ...props }) => {
  return (
    <div>
      <pre>{JSON.stringify(props, null, 2)}</pre>
      {props.children}
    </div>
  )
}

export const MdxWrapper = ({ children, ...props }) => {
  return (
    <div>
      <pre>{JSON.stringify(props, null, 2)}</pre>
      {props.children}
    </div>
  )
}
