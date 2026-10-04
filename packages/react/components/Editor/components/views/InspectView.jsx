// Dependencies
import React, { useContext, useState } from 'react'
import { useDesignTranslation } from '../../../../hooks/useDesignTranslation/index.jsx'
import { draft, missingMeasurements } from '../../lib/index.jsx'
// Context
import { ModalContext } from '@freesewing/react/context/Modal'
// Components
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { Null } from '@freesewing/react/components/Null'
import { ZoomablePattern } from '../ZoomablePattern.jsx'
import { PatternLayout } from '../PatternLayout.jsx'
import { Xray } from '@freesewing/react/components/Xray'
import { DraftErrorHandler } from './DraftErrorHandler.jsx'
import { FilterInput } from '@freesewing/react/components/Input'
import { KioskIcon, ScaleIcon, BulletIcon, IncludeIcon } from '@freesewing/react/components/Icon'

/**
 * The inspect view allows users to inspect their pattern
 *
 * @param (object) props - All the props
 * @param {function} props.config - The editor configuration
 * @param {function} props.Design - The design constructor
 * @param {array} props.missingMeasurements - List of missing measurements for the current design
 * @param {object} props.state - The ViewWrapper state object
 * @param {object} props.state.settings - The current settings
 * @param {object} props.update - Helper object for updating the ViewWrapper state
 * @return {function} DraftView - React component
 */
export const InspectView = ({ Design, state, update, config }) => {
  const [highlight, setHighlight] = useState([]) // List of things to highlight in the view
  const { settings = {} } = state // Guard against undefined settings
  const { setModal, clearModal, modalContent } = useContext(ModalContext)

  const info = {
    set: (info) => setModal(<ModalWrapper keepOpenOnClick>{info}</ModalWrapper>),
    clear: clearModal,
  }

  /*
   * Don't trust that we have all measurements
   *
   * We do not need to change the view here. That is done in the central
   * ViewWrapper componenet. However, checking the measurements against
   * the design takes a brief moment, so this component will typically
   * render before that happens, and if measurements are missing it will
   * throw and error.
   *
   * So when measurements are missing, we just return here and the view
   * will switch on the next render loop.
   */
  if (missingMeasurements(state)) return <Null />

  /*
   * First, attempt to draft
   */
  const { pattern, failure, errors } = draft(Design, settings)

  /*
   * Create object holding strings for translation
   */
  const strings = useDesignTranslation(pattern.designConfig.data.id)

  /*
   * This method maintains a list of content to highlight in the Xray view
   */
  const toggleHighlight = (entry, evt) => {
    // Prevent click from bubbling up
    evt.stopPropagation()
    if (highlight.includes(entry)) setHighlight([...highlight].filter((item) => item !== entry))
    else setHighlight([...highlight, entry])
  }
  const clearHighlight = () => setHighlight([])

  const renderProps = pattern.getRenderProps()
  const output = (
    <>
      <InspectFilter {...{ renderProps, highlight, toggleHighlight, clearHighlight }} />
      <DraftErrorHandler {...{ failure, errors }} />
      <ZoomablePattern
        renderProps={renderProps}
        patternLocale={state.locale || 'en'}
        rotate={state.ui.rotate}
        strings={strings}
      >
        <Xray
          renderProps={renderProps}
          drillProps={{ info, highlight }}
          className={`freesewing pattern w-full ${state.ui?.rotate ? '-rotate-90' : ''}`}
          strings={strings}
        />
      </ZoomablePattern>
      {modalContent}
    </>
  )

  return <PatternLayout {...{ update, Design, output, state, pattern, config, strings }} />
}

const colors = {
  point: 'btn-primary',
  path: 'btn-secondary',
  snippet: 'btn-info',
  other: 'btn-accent',
}
const getColorIcon = (entry, small) => {
  let color = 'btn-accent'
  let icon = small ? <IncludeIcon className="w-3 h-3" /> : <IncludeIcon />
  if (entry.includes('.points.')) {
    color = 'btn-primary'
    icon = small ? <BulletIcon className="w-3 h-3" /> : <BulletIcon />
  } else if (entry.includes('.paths.')) {
    color = 'btn-path'
    icon = small ? <ScaleIcon className="w-3 h-3" /> : <ScaleIcon />
  } else if (entry.includes('.snippets.')) {
    color = 'btn-info'
    icon = small ? <KioskIcon className="w-3 h-3" /> : <KioskIcon />
  }

  return [color, icon]
}

const InspectFilter = ({ renderProps, highlight, toggleHighlight, clearHighlight }) => {
  const [filter, setFilter] = useState('')

  const list = []
  for (const stack of Object.values(renderProps.stacks)) {
    list.push(`${stack.name}`)
    for (const part of stack.parts) {
      for (const [name, point] of Object.entries(part.points)) {
        list.push(`${stack.name}.points.${name}`)
      }
      for (const [name, path] of Object.entries(part.paths)) {
        list.push(`${stack.name}.paths.${name}`)
      }
      for (const [name, snippet] of Object.entries(part.snippets)) {
        list.push(`${stack.name}.snippets.${name}`)
      }
    }
  }

  const filtered = filter
    ? list.filter((entry) => entry.toLowerCase().includes(filter.toLowerCase())).sort()
    : list.sort()

  return (
    <div className="relative">
      <FilterInput
        {...{ filter, setFilter }}
        placeholder="Filter points or paths"
        hitCount={filter ? filtered.length : false}
      />
      {filter ? (
        <ul
          className="absolute top-12 left-2 bg-base-100/90 z-20 w-full"
          onClick={() => setFilter('')}
        >
          {filtered.map((entry) => {
            const [color, icon] = getColorIcon(entry)
            return (
              <li key={entry} className="py-0.5">
                <button
                  className={`btn btn-sm ${color} ${highlight.includes(entry) ? 'btn-outline' : ''}`}
                  onClick={(evt) => toggleHighlight(entry, evt)}
                >
                  {icon} {entry}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
      <div className="flex flex-row flex-wrap items-center gap-1">
        {highlight.map((entry, i) => (
          <button
            className={`btn btn-xs btn-outline btn-secondary text-base-content hover:text-error-content hover:border-error hover:btn-error`}
            style={{
              border: `2px solid var(--pattern-color-${i})`,
            }}
            onClick={(evt) => toggleHighlight(entry, evt)}
          >
            {getColorIcon(entry, 1)[1]} {entry}
          </button>
        ))}
        {highlight.length > 1 ? (
          <button className="btn btn-xs btn-error" onClick={clearHighlight}>
            Clear all
          </button>
        ) : null}
      </div>
    </div>
  )
}
