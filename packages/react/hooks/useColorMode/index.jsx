import { useState, useEffect } from 'react'

/**
 * The useColorMorio hook
 *
 * This hook provides access to the current color mode (dark/light)
 * however, it assumes that the html tag has a data-theme property that
 * stores the color mode (and falls back to light when not).
 *
 * This is the way it works in daisy-ui, but if you handle it in a
 * different way, YMMV
 */
export function useColorMode() {
  const [colorMode, setColorMode] = useState(() => {
    // In the browser, grab the attribute, fall back to light as default
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') || 'light'
    }

    // Outside the browser, just use light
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
