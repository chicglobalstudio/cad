/**
 * Shim for @docusaurus/theme-common
 * Only implements the parts used by @freesewing/react: useColorMode
 */
import { useState, useEffect } from 'react'

export function useColorMode() {
  const [colorMode, setColorMode] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') || 'light'
    }
    return 'light'
  })

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setColorMode(document.documentElement.getAttribute('data-theme') || 'light')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  return {
    colorMode,
    setColorMode: (mode) => {
      document.documentElement.setAttribute('data-theme', mode)
      setColorMode(mode)
    },
  }
}
