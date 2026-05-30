import { BrowserRouter } from 'react-router'
import { ModalContextProvider } from '@freesewing/react/context/Modal'
import { LoadingStatusContextProvider } from '@freesewing/react/context/LoadingStatus'
import { AppRoutes } from './routes.jsx'


/**
 * Root component for the FreeSewing.ui website
 *
 * @component
 * @returns {JSX.Element}
 */
export default function App() {
  return (
    <ModalContextProvider>
      <LoadingStatusContextProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </LoadingStatusContextProvider>
    </ModalContextProvider>
  )
}

