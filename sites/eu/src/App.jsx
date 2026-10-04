import React from 'react'
import { BrowserRouter } from 'react-router'
import { BackendContextProvider } from '@freesewing/react/context/Backend'
import { ModalContextProvider } from '@freesewing/react/context/Modal'
import { LoadingStatusContextProvider } from '@freesewing/react/context/LoadingStatus'
import { AppRoutes } from './routes.jsx'
import { Robot } from '@freesewing/react/components/Robot'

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
    <ErrorBoundary>
      <BackendContextProvider url={BACKEND_URL}>
        <ModalContextProvider>
          <LoadingStatusContextProvider>
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </LoadingStatusContextProvider>
        </ModalContextProvider>
      </BackendContextProvider>
    </ErrorBoundary>
  )
}

/**
 * Error boundary
 */
function _ErrorBoundary({ error, children }) {
  if (error)
    return (
      <div className="max-w-7xl m-auto my-12 pros m-auto text-center">
        <h1 className="text-7xl font-bold uppercase my-8">Oops!</h1>
        <div className="max-w-sm m-auto px-8">
          <Robot pose="ohno" />
        </div>
        <div className="prose px-4">
          <h2>Something went wrong</h2>
          <p>
            We are sorry, but something went off the rails and we were unable to catch it in time.
          </p>
          <p>Please use once of the links below to back out of this crash.</p>
          <p>
            <a href="/">Home</a>
            <br />
            <a href="/blog">Blog</a>
            <br />
            <a href="/editor">Editor</a>
            <br />
            <a href="/designs">Designs</a>
            <br />
            <a href="/showcase">Showcase</a>
            <br />
            <a href="/docs">Documentation</a>
            <br />
            &mdash;
            <br />
            <a href="/support">Support</a>
          </p>
        </div>
      </div>
    )

  return children
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }
  componentDidCatch(error, errorInfo) {
    console.log(error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-7xl m-auto my-12 pros m-auto text-center">
          <h1 className="text-7xl font-bold uppercase my-8">Oops!</h1>
          <div className="max-w-sm m-auto px-8">
            <Robot pose="ohno" />
          </div>
          <div className="prose px-4">
            <h2>Something went wrong</h2>
            <p>
              We are sorry, but something went off the rails and we were unable to catch it in time.
            </p>
            <p>Please use once of the links below to back out of this crash.</p>
            <p>
              <a href="/">Home</a>
              <br />
              <a href="/blog">Blog</a>
              <br />
              <a href="/editor">Editor</a>
              <br />
              <a href="/designs">Designs</a>
              <br />
              <a href="/showcase">Showcase</a>
              <br />
              <a href="/docs">Documentation</a>
              <br />
              &mdash;
              <br />
              <a href="/support">Support</a>
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
