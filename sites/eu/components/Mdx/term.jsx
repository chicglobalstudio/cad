import { useContext, useState, useEffect } from 'react'
import { ModalContext } from '@freesewing/react/context/Modal'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { linkClasses } from '@freesewing/utils'
import { jargon } from 'prebuild/jargon.mjs'

function findTerm(jargon, terminology, text) {
  if (typeof text !== 'string') return false
  const lower = text.toLowerCase()

  if (jargon[lower]) return jargon[lower]
  if (terminology[lower]) return terminology[lower]

  for (const val of Object.values(jargon)) {
    if (val.aliases?.includes(lower)) return val
  }
  for (const val of Object.values(terminology)) {
    if (val.aliases?.includes(lower)) return val
  }

  return false
}

const JargonModal = ({ term }) => {
  const Content = term.content
  return (
    <ModalWrapper wide keepOpenOnClick>
      <div>
        <h2>{term.title}</h2>
        {Content && <Content />}
      </div>
    </ModalWrapper>
  )
}

export const Term = ({ children }) => {
  const { setModal } = useContext(ModalContext)
  const [term, setTerm] = useState(undefined) // undefined = not loaded yet

  // Not loaded yet or not a term — render as regular em
  if (!term) return <em>{children}</em>

  const className = `${linkClasses} tw:underline tw:decoration-dashed tw:hover:decoration-3 tw:hover:decoration-solid tw:cursor-help`

  if (term.content) {
    return (
      <button onClick={() => setModal(<JargonModal term={term} />)} className={className}>
        {children}{' '}
        <span className="tw:inline-block tw:-translate-y-2 tw:-translate-x-0.5 tw:font-bold tw:text-sm">
          ?
        </span>
      </button>
    )
  }

  return (
    <a href={term.url} title={term.title} className={className}>
      {term.title}
    </a>
  )
}
