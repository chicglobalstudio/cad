import React from 'react'
import { Outlet } from 'react-router'
import { BackendContextProvider } from '@freesewing/react/context/Backend'
import { ModalContextProvider, ModalContext } from '@freesewing/react/context/Modal'
import { LoadingStatusContextProvider, LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
import { useContext } from 'react'
import Navbar from './navbar.jsx'
import Footer from './footer.jsx'

const BACKEND_URL =
  typeof window !== 'undefined'
    ? (window.__FREESEWING_BACKEND_URL__ || import.meta.env.VITE_BACKEND_URL || 'https://backend.freesewing.eu')
    : 'https://backend.freesewing.eu'

function InnerShell() {
  const { modalContent } = useContext(ModalContext)
  const { LoadingStatus } = useContext(LoadingStatusContext)

  return (
    <div className="tailwind-container tw:min-h-screen tw:flex tw:flex-col tw:bg-base-100 tw:text-base-content">
      <LoadingStatus />
      <Navbar />
      <main className="tw:flex-1">
        <Outlet />
      </main>
      <Footer />
      {typeof modalContent === 'function' ? modalContent() : modalContent}
    </div>
  )
}

export default function AppShell() {
  return (
    <BackendContextProvider url={BACKEND_URL}>
      <ModalContextProvider>
        <LoadingStatusContextProvider>
          <InnerShell />
        </LoadingStatusContextProvider>
      </ModalContextProvider>
    </BackendContextProvider>
  )
}
