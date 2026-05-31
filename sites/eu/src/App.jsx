import { BrowserRouter } from 'react-router'
import { BackendContextProvider } from '@freesewing/react/context/Backend'
import { ModalContextProvider } from '@freesewing/react/context/Modal'
import { LoadingStatusContextProvider } from '@freesewing/react/context/LoadingStatus'
import { AppRoutes } from './routes.jsx'

const BACKEND_URL =
  typeof window !== 'undefined'
    ? window.__FREESEWING_BACKEND_URL__ ||
      import.meta.env.VITE_BACKEND_URL ||
      'https://backend.freesewing.eu'
    : 'https://backend.freesewing.eu'

/**
 * Root component for the FreeSewing.ui website
 *
 * @component
 * @returns {JSX.Element}
 */
export default function App() {
  return (
    <BackendContextProvider url={BACKEND_URL}>
      <ModalContextProvider>
        <LoadingStatusContextProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </LoadingStatusContextProvider>
      </ModalContextProvider>
    </BackendContextProvider>
  )
}
