import React, { createContext } from 'react'

/*
 * The actual context
 */
export const MorioContext = createContext({ url: 'https://morio.freesewing.eu' })

/**
 * The Morio context provider
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} props.url - The URL of the backend to use
 * @param {JSX.Element} props.children - The component children, will be rendered if props.js is not set
 * @returns {JSX.Element}
 */
export function MorioContextProvider({ url, children }) {
  return <MorioContext.Provider value={{ url }}>{children}</MorioContext.Provider>
}
