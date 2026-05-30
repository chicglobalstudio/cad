import React, { useState } from 'react'
import { defaultConfig as config } from '../../config/index.jsx'
import { viewIcons, viewLabels } from './index.jsx'
// Components
import { Popout } from '@freesewing/react/components/Popout'
import { H2, H4, H5 } from '@freesewing/react/components/Heading'

/**
 * The design view is loaded if and only if not design is passed to the editor
 *
 * @param (object) props - All the props
 * @param {object} designs - Object holding all designs
 * @param {object} update - ViewWrapper state update object
 */
export const ViewPicker = ({ Design, update, state }) => {
  const [showDev, setShowDev] = useState(false)

  /*
   * If we don't have the measurements, only present measurements free views
   */
  if (state._.missingMeasurements.length > 1)
    return (
      <div className="text-center mt-8 mb-24 px-4 max-w-xl mx-auto">
        <H2>Choose a view</H2>
        <div className="flex flex-col mx-auto justify-center gap-2 mt-4">
          {config.measurementsFreeViews
            .filter((view) => view !== 'picker')
            .map((view) => (
              <MainCard key={view} {...{ view, update, Design }} />
            ))}
          <Popout type="note">
            <div className="text-left">
              <H5>pe:measurementsFreeViewsOnly.t:</H5>
              <p>pe:measurementsFreeViewsOnly.d</p>
            </div>
          </Popout>
        </div>
      </div>
    )

  return (
    <div className="text-center mt-8 mb-24 px-4">
      <H2>Choose an Editor View</H2>
      <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-2 mx-auto justify-center gap-2 lg:gap-4 mt-4">
        {config.mainViews.map((view) => (
          <MainCard key={view} {...{ view, update, Design }} />
        ))}
      </div>
      <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-4 mx-auto justify-center gap-2 lg:gap-4 mt-4">
        {config.extraViews.map((view) => (
          <ExtraCard key={view} {...{ view, update }} />
        ))}
      </div>
      {showDev || state.ui.ux > 3 ? (
        <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-4 mx-auto justify-center gap-2 lg:gap-4 mt-4">
          {config.devViews.map((view) => (
            <ExtraCard key={view} {...{ view, update }} />
          ))}
        </div>
      ) : null}
      {state.ui.ux < 4 ? (
        <button className="daisy-btn daisy-btn-ghost mt-2" onClick={() => setShowDev(!showDev)}>
          {showDev ? 'Hide' : 'Show'} Advanced Views
        </button>
      ) : null}
    </div>
  )
}

const MainCard = ({ view, update }) => {
  const Icon = viewIcons[view]

  return (
    <button
      className={`border shadow p-4 rounded-lg w-full hover:bg-secondary/20 flex flex-col`}
      title={viewLabels[view].t}
      onClick={() => update.view(view)}
    >
      <H4>
        <div className={`flex flex-row items-start justify-between p-0 mb-2 text-left`}>
          <span>{viewLabels[view].t}</span>
          <Icon className="w-10 h-10" />
        </div>
      </H4>
      <p className={`text-left text-lg m-0 p-0 grow-2 font-medium`}>{viewLabels[view].d}</p>
    </button>
  )
}

const ExtraCard = ({ view, update }) => {
  const Icon = viewIcons[view]
  return (
    <button
      className="border shadow p-3 rounded-lg w-full hover:bg-secondary/20 flex flex-col"
      title={viewLabels[view].t}
      onClick={() => update.view(view)}
    >
      <H5>
        <div className="flex flex-row items-center justify-between p-0 mb-1 text-left">
          <span>{viewLabels[view].t}</span>
          <Icon className="w-8 h-8" />
        </div>
      </H5>
      <p className="text-left m-0 p-0 grow-2">{viewLabels[view].d}</p>
    </button>
  )
}
