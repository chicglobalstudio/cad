/**
 * Shim for @theme/Layout
 * In the new Vite site, pages are already wrapped in AppShell.
 * This shim simply renders children, ignoring the layout wrapper.
 */
import React from 'react'

export default function Layout({ children }) {
  return <>{children}</>
}
