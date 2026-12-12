import { useContext, useState, useEffect } from 'react'
import { ModalContext } from '@freesewing/react/context/Modal'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { linkClasses } from '@freesewing/utils'
import { jargon } from 'prebuild/jargon.mjs'
import { terminology } from 'prebuild/terminology.mjs'
import { Jargon } from 'prebuild/Jargon.jsx'
const findJargon = (text) => findTerm(text, jargon)
const findTerminology = (text) => findTerm(text, terminology)
import { MdxWrapper } from './wrapper.jsx'

function findTerm(text, data) {
  if (typeof text !== 'string') text = `${text}`
  const lower = text.toLowerCase()

  // Need to use `hasOwnProperty`, otherwise base object properties like
  // e.g. `constructor` could be incorrectly returned.
  if (data.hasOwnProperty(lower)) return data[lower]

  for (const val of Object.values(data)) {
    if (val.aliases?.includes(lower)) return val
  }

  return false
}

const JargonModal = ({ term }) => {
  return (
    <ModalWrapper wide keepOpenOnClick>
      <div className="in-modal">
        <h1>{term.title}</h1>
        <MdxWrapper>
          <Jargon term={term.key} />
        </MdxWrapper>
      </div>
    </ModalWrapper>
  )
}

export const Term = ({ children }) => {
  const { setModal } = useContext(ModalContext)

  const className = `${linkClasses} underline decoration-dashed hover:decoration-3 hover:decoration-solid cursor-help`
  // Is it a jargon term?
  let term = findJargon(children)
  if (term)
    return (
      <button onClick={() => setModal(<JargonModal term={term} />)} className={className}>
        <em>{children}</em>{' '}
        <span className="inline-block -translate-y-2 -translate-x-0.5 font-bold text-sm">?</span>
      </button>
    )

  // Is it terminology?
  term = findTerminology(children)
  if (term)
    return (
      <a href={term.url} title={term.title}>
        {children}
      </a>
    )

  // It's just an em tag
  return <em>{children}</em>
}
