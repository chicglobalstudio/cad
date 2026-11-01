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
import {
  Xray,
  StackXrayInfo,
  PathXrayInfo,
  PointXrayInfo,
  SnippetXrayInfo,
} from '@freesewing/react/components/Xray'
import { DraftErrorHandler } from './DraftErrorHandler.jsx'
import { FilterInput } from '@freesewing/react/components/Input'
import {
  CloseIcon,
  KioskIcon,
  ScaleIcon,
  BulletIcon,
  IncludeIcon,
} from '@freesewing/react/components/Icon'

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

  /*
   * Helpers for triggering info modal
   */
  const info = {
    set: (info) => setModal(<ModalWrapper keepOpenOnClick>{info}</ModalWrapper>),
    clear: clearModal,
    // This loads stack/path/point info based on the highlight ID
    load: (id) => {
      let content = null
      const chunks = id.split('.')
      const stackName = chunks.length > 1 ? `${chunks[0]}.${chunks[1]}` : false
      // Points
      if (chunks[2] === 'points') {
        return setModal(
          <ModalWrapper keepOpenOnClick>
            <PointXrayInfo
              {...{
                point: renderProps.stacks[stackName].parts[0].points[chunks[3]],
                pointName: chunks[3],
                part: renderProps.stacks[stackName].parts[0],
                stackName,
              }}
            />
          </ModalWrapper>
        )
      }
      // Paths
      else if (chunks[2] === 'paths') {
        return setModal(
          <ModalWrapper keepOpenOnClick>
            <PathXrayInfo
              {...{
                path: renderProps.stacks[stackName].parts[0].paths[chunks[3]],
                pathName: chunks[3],
                part: renderProps.stacks[stackName].parts[0],
                stackName,
              }}
            />
          </ModalWrapper>
        )
      }
      // Snippets
      else if (chunks[2] === 'snippets') {
        return setModal(
          <ModalWrapper keepOpenOnClick>
            <SnippetXrayInfo
              {...{
                snippet: renderProps.stacks[stackName].parts[0].snippets[chunks[3]],
                snippetName: chunks[3],
                part: renderProps.stacks[stackName].parts[0],
                stackName,
              }}
            />
          </ModalWrapper>
        )
      }
      // Stacks
      else if (chunks.length === 2) {
        return setModal(
          <ModalWrapper keepOpenOnClick>
            <StackXrayInfo
              {...{
                stack: renderProps.stacks[stackName],
                stackName,
              }}
            />
          </ModalWrapper>
        )
      }
      // This should not happen
      else {
      }
      console.log(`Load ${id}`, chunks, pattern, renderProps)
    },
  }

  const output = (
    <>
      <InspectFilter {...{ pattern, highlight, toggleHighlight, clearHighlight, info }} />
      <DraftErrorHandler {...{ failure, errors }} />
      <ZoomablePattern
        renderProps={renderProps}
        patternLocale={state.locale || 'en'}
        rotate={state.ui.rotate}
        strings={strings}
      >
        <Xray
          renderProps={renderProps}
          drillProps={{ info, highlight, toggleHighlight }}
          className={`freesewing pattern w-full ${state.ui?.rotate ? '-rotate-90' : ''}`}
          strings={strings}
        />
      </ZoomablePattern>
      {modalContent}
    </>
  )

  return <PatternLayout {...{ update, Design, output, state, pattern, config, strings }} />
}

const getColorIcon = (entry, small) => {
  let color = 'var(--pattern-contrast)'
  let icon = small ? <IncludeIcon className="w-4 h-4" /> : <IncludeIcon />
  if (entry.includes('.points.')) {
    color = 'var(--pattern-mark)'
    icon = small ? <BulletIcon className="w-4 h-4" /> : <BulletIcon />
  } else if (entry.includes('.paths.')) {
    color = 'var(--pattern-note)'
    icon = small ? <ScaleIcon className="w-4 h-4" /> : <ScaleIcon />
  } else if (entry.includes('.snippets.')) {
    color = 'var(--pattern-lining)'
    icon = small ? <KioskIcon className="w-4 h-4" /> : <KioskIcon />
  }

  return [color, icon]
}

const InspectFilter = ({ pattern, highlight, toggleHighlight, clearHighlight, info }) => {
  const [filter, setFilter] = useState('')

  const list = []
  for (const stack of Object.values(pattern.stacks || {})) {
    list.push(`${stack.name}`)
    for (const part of stack.parts) {
      for (const [name, point] of Object.entries(part.points || {})) {
        list.push(`${stack.name}.points.${name}`)
      }
      for (const [name, path] of Object.entries(part.paths || {})) {
        list.push(`${stack.name}.paths.${name}`)
      }
      for (const [name, snippet] of Object.entries(part.snippets || {})) {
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
      <div
        className={`flex flex-row flex-wrap items-center gap-1 ${highlight.length > 0 ? 'mb-4' : ''}`}
      >
        {highlight.map((entry, i) => (
          <div key={i}>
            <button
              className={`btn btn-xs btn-primary rounded-r-none px-1`}
              onClick={() => info.load(entry)}
              style={{
                backgroundColor: getColorIcon(entry, 1)[0],
                borderColor: getColorIcon(entry, 1)[0],
              }}
            >
              {getColorIcon(entry, 1)[1]}
            </button>
            <button
              className={`btn btn-xs btn-primary rounded-none`}
              onClick={() => info.load(entry)}
            >
              {entry}
            </button>
            <button
              className={`btn btn-xs btn-primary btn-outline rounded-l-none px-0.5`}
              onClick={(evt) => toggleHighlight(entry, evt)}
              title="Show info"
            >
              <CloseIcon className="w-5 h-5" stroke={3} />
            </button>
          </div>
        ))}
        {highlight.length > 1 ? (
          <button className="btn btn-xs btn-error ml-2" onClick={clearHighlight}>
            <CloseIcon className="w-5 h-5" stroke={3} />
            <span className="pl-1 text-sm">Clear all</span>
          </button>
        ) : null}
      </div>
    </div>
  )
}
