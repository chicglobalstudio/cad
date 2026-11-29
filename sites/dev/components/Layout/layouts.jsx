import { Sidebar } from './sidebar.jsx'

/**
 * The default full-page FreeSewing layout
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

/**
 * The default full-page FreeSewing layout
 *
 * @component
 * @param {object} props - All component props are passed through
 * @param {JSX.Element} props.children - The component children, will be rendered inside the page
 * @returns {JSX.Element}
 */
export const SplashLayout = ({ children }) => (
  <div className="min-h-[75vh] w-full m-auto p-0">{children}</div>
)
