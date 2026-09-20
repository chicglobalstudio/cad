// Dependencies
import { designMeasurements } from '../../lib/index.jsx'
import { capitalize } from '@freesewing/utils'
import { measurements as measurementsTranslations } from '@freesewing/i18n'
// Context
import { ModalContext } from '@freesewing/react/context/Modal'
// Hooks
import React, { Fragment, useState, useEffect, useContext } from 'react'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Popout } from '@freesewing/react/components/Popout'
import { NumberInput } from '@freesewing/react/components/Input'
import {
  BookmarkIcon,
  CuratedMeasurementsSetIcon,
  EditIcon,
  MeasurementsSetIcon,
  FingerprintIcon,
} from '@freesewing/react/components/Icon'
import { Accordion } from '../Accordion.jsx'
import { MeasurementsEditor } from '../MeasurementsEditor.jsx'
import { BookmarkedSetPicker, CuratedSetPicker, UserSetPicker } from '../Set.jsx'
import { HeaderMenu } from '../HeaderMenu.jsx'
import { H1, H5 } from '@freesewing/react/components/Heading'

const iconClasses = {
  className: 'w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 shrink-0',
  stroke: 1.5,
}

const horFlexClasses = 'flex flex-row items-center justify-between gap-4 w-full'

/**
 * The measurements view is loaded to update/set measurements
 *
 * It will be automatically loaded if we do not have all required measurements for a design.
 *
 * @param {Object} props - All the props
 * @param {Function} props.config - The editor configuration
 * @param {Function} props.Design - The design constructor
 * @param {Array} props.missingMeasurements - List of missing measurements for the current design
 * @param {Object} props.state - The editor state object
 * @param {Object} props.update - Helper object for updating the editor state
 * @return {Function} MeasurementsView - React component
 */
export const MeasurementsView = ({
  config,
  Design,
  missingMeasurements,
  state,
  update,
  design,
}) => {
  const { modalContent } = useContext(ModalContext)
  /*
   * If there is no view set, completing measurements will switch to the view picker
   * Which is a bit confusing. So in this case, set the view to measurements.
   */
  useEffect(() => {
    if (state.view !== 'measurements') update.view('measurements')
    if (state._.missingMeasurements && state._.missingMeasurements.length > 0)
      update.notify(
        {
          msg: 'To generate this pattern, we need some additional measurements',
          icon: 'tip',
        },
        'missingMeasurements'
      )
    else update.notifySuccess(`We have all measurements to draft ${capitalize(design)}`)
  }, [state.view, update])

  const loadMeasurements = (set, fromPublicRoute = false) => {
    update.settings(
      ['measurements'],
      designMeasurements(Design, fromPublicRoute ? set.measurements : set.measies)
    )
    update.settings(['units'], set.imperial ? 'imperial' : 'metric')
    // Save the measurement set name to pattern settings
    if (set.nameEn)
      // Curated measurement set
      update.settings(['metadata'], { setName: set.nameEn })
    else if (set.name)
      // User measurement set
      update.settings(['metadata'], { setName: set.name })
    update.notifySuccess(
      <div className="flex flex-row items-center justify-between w-full flex-wrap gap-2">
        <span>Measurements loaded</span>
        <button
          className="btn btn-success btn-outline border-white"
          onClick={() => update.view('draft')}
        >
          <span className="text-white">Load Draft View</span>
        </button>
      </div>
    )
  }

  return (
    <>
      <HeaderMenu state={state} {...{ config, update }} />
      <div className="max-w-7xl mt-8 mx-auto px-4 mb-4">
        <H1>Measurements</H1>
        {missingMeasurements && missingMeasurements.length > 0 ? (
          <Popout type="note" dense>
            <h4>
              To generate this pattern, we need {missingMeasurements.length} additional measurement
              {missingMeasurements.length === 1 ? '' : 's'}:
            </h4>
            <ol className="list list-inside flex flex-row flex-wrap ml-0 pl-0">
              {missingMeasurements.map((m, i) => (
                <li key={i} className="flex">
                  {i > 0 ? <span className="pr-2">,</span> : null}
                  <span className="font-medium">{measurementsTranslations[m]}</span>
                </li>
              ))}
            </ol>
          </Popout>
        ) : (
          <Popout type="tip" dense>
            <H5>We have all required measurements to draft this pattern</H5>
            <div className="flex flex-row flex-wrap gap-2 mt-2">
              <button className="btn btn-primary" onClick={() => update.view('draft')}>
                Draft Pattern
              </button>
              <button className="btn btn-primary btn-outline" onClick={() => update.view('picker')}>
                Choose a different view
              </button>
            </div>
          </Popout>
        )}
        <div className="my-6" />
        {config.enableBackend ? (
          <>
            {/* Own measurements sets */}
            <MeasurementsPickerDetails
              id="ownsets"
              title="Choose one of your own measurements sets"
              desc="Pick any of your own measurements sets that have all required measurements to generate this pattern."
              Icon={MeasurementsSetIcon}
            >
              <UserSetPicker
                size="md"
                clickHandler={loadMeasurements}
                missingClickHandler={loadMeasurements}
                {...{ config, Design }}
              />
            </MeasurementsPickerDetails>

            {/* Bookmarked measurements sets */}
            <MeasurementsPickerDetails
              id="bookmarkedsets"
              title="Choose one of the own measurements sets you bookmarked"
              desc="If you have bookmarked any measurements sets, you can select from those too."
              Icon={BookmarkIcon}
            >
              <BookmarkedSetPicker
                size="md"
                clickHandler={loadMeasurements}
                missingClickHandler={loadMeasurements}
                {...{ config, Design }}
              />
            </MeasurementsPickerDetails>

            {/* Curated measurements sets */}
            <MeasurementsPickerDetails
              id="curatedsets"
              title="Choose one of FreeSewing's curated measurements sets"
              desc="If you're just looking to try out our platform, you can select from our list of curated measurements sets."
              Icon={CuratedMeasurementsSetIcon}
            >
              <CuratedSetPicker key={2} clickHandler={loadMeasurements} {...{ config, Design }} />
            </MeasurementsPickerDetails>

            {/* Load measurements sets by UUID */}
            <MeasurementsPickerDetails
              id="loadid"
              title="Load a measurements set by UUID"
              desc="If you know the UUID of a measurements set — either one of your own or a public set — we can load it for you."
              Icon={FingerprintIcon}
            >
              <LoadMeasurementsSetById key={2} {...{ loadMeasurements, update }} />
            </MeasurementsPickerDetails>
          </>
        ) : null}

        {/* Manual input is always an option */}
        <details name="pick" className="border border-base-content/30 rounded p-0 my-2">
          <summary className="w-full flex flex-col hover:cursor-pointer hover:bg-primary/20 px-4 py-2">
            <div
              id="editmeasurements"
              className="flex flex-row items-center justify-between gap-4 w-full"
            >
              <H5>Edit measurements by hand</H5>
              <EditIcon {...iconClasses} />
            </div>
            <p className="text-left">You can manually set or override measurements below.</p>
          </summary>
          <MeasurementsEditor key={2} {...{ Design, config, update, state }} />
        </details>
      </div>
      {modalContent}
    </>
  )
}

const MeasurementsPickerDetails = ({ id, title, Icon, desc, children }) => (
  <details name="pick" className="border border-base-content/30 rounded p-0 my-2">
    <summary className="w-full flex flex-col hover:cursor-pointer hover:bg-primary/20 px-4 py-2">
      <div id={id} className="flex flex-row items-center justify-between gap-4 w-full">
        <H5>{title}</H5>
        <Icon {...iconClasses} />
      </div>
      <p className="text-left">{desc}</p>
    </summary>
    <div className="px-6 py-2">{children}</div>
  </details>
)

const LoadMeasurementsSetById = ({ loadMeasurements, update }) => {
  const backend = useBackend()
  const [id, setId] = useState('')

  return (
    <div>
      <div className="flex flex-row gap-2 items-end">
        <NumberInput
          label="Measurements Set ID"
          update={setId}
          current={id}
          valid={(val) => Number(val) == val}
        />
        <button
          className="btn btn-primary"
          onClick={() => loadPublicMeasurementsSet(id, backend, loadMeasurements, update)}
        >
          Load set
        </button>
      </div>
    </div>
  )
}

async function loadPublicMeasurementsSet(id, backend, loadMeasurements, update) {
  update.startLoading('getset', {
    msg: 'Loading measurements set from the FreeSewing backend',
    icon: 'spinner',
  })
  const result = await backend.getPublicSet(id)
  if (result[0] === 200 && result[1].measurements) {
    loadMeasurements(result[1], true)
    update.clearLoading()
    update.notifySuccess(
      <div className="flex flex-row items-center justify-between w-full flex-wrap gap-2">
        <span>Measurements set loaded</span>
        <button
          className="btn btn-success btn-outline border-white"
          onClick={() => update.view('draft')}
        >
          <span className="text-white">Load Draft View</span>
        </button>
      </div>
    )
  } else {
    update.clearLoading()
    update.notifyFailure('Failed to load measurements set', 'getsetko')
  }
}
