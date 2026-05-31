import { Sidebar } from './sidebar.jsx'

/**
 * The default full-page Morio layout
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {JSX.Element} props.children - The component children, will be rendered inside the page
 * @returns {JSX.Element}
 */
export const DefaultLayout = ({ children = [] }) => (
  <div className="flex flex-row items-start w-full justify-between p-0 gap-0 items-stretch min-h-screen xl:gap-8">
    <Sidebar />
    <div className="w-full m-0 p-0 h-full min-h-screen flex-auto">{children}</div>
  </div>
)

export const SplashLayout = ({ children }) => (
  <div className="min-h-[75vh] w-full m-auto p-0">{children}</div>
)

export const OidcLayout = ({ children }) => (
  <div className="w-full m-auto p-0" style={{ minHeight: 'calc(100vh - 8rem)' }}>
    {children}
  </div>
)

//const Arrows = () => (
//  <>
//    <RightIcon className="w-4 h-4 text-success" />
//    <RightIcon className="w-4 h-4 -ml-3 text-secondary" />
//    <RightIcon className="w-4 h-4 -ml-3 text-accent" />
//  </>
//)
