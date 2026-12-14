import { createContext, useState } from 'react'

export const TitleContext = createContext(null)

export const TitleContextProvider = ({ children }) => {
  const [title, setTitle] = useState('Morio')

  return (
    <TitleContext.Provider value={{ title, setTitle }}>
      {children}
    </TitleContext.Provider>
  )
}

