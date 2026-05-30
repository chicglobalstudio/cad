// Dependencies
import { measurements as measurementsTranslations } from '@freesewing/i18n'
import { requiredMeasurements as designMeasurements } from '@freesewing/collection'
import { imageStaticUrl, hasRequiredMeasurements } from '@freesewing/utils'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
import { ModalContext } from '@freesewing/react/context/Modal'
// Hooks
import React, { useState, useEffect, Fragment, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Link as WebLink } from '@freesewing/react/components/Link'
import { NoIcon, OkIcon, PlusIcon, TrashIcon, UploadIcon } from '@freesewing/react/components/Icon'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { NewSet } from './Set.jsx'

/**
 * The component for the measurements sets in the user's account.
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @returns {JSX.Element}
 */
export const Sets = ({ Link = false }) => {
  if (!Link) Link = WebLink

  // Hooks
  const { control } = useAccount()
  const backend = useBackend()

  // State
  const [sets, setSets] = useState([])
  const [selected, setSelected] = useState({})
  const [refresh, setRefresh] = useState(0)

  // Context
  const { setLoadingStatus, LoadingProgress } = useContext(LoadingStatusContext)
  const { setModal } = useContext(ModalContext)

  // Effects
  useEffect(() => {
    const getSets = async () => {
      const [status, body] = await backend.getSets()
      if (status === 200 && body.result === 'success') setSets(body.sets)
    }
    getSets()
  }, [refresh])

  // Helper var to see how many are selected
  const selCount = Object.keys(selected).length

  // Helper method to toggle single selection
  const toggleSelect = (uuid) => {
    const newSelected = { ...selected }
    if (newSelected[uuid]) delete newSelected[uuid]
    else newSelected[uuid] = 1
    setSelected(newSelected)
  }

  // Helper method to toggle select all
  const toggleSelectAll = () => {
    if (selCount === sets.length) setSelected({})
    else {
      const newSelected = {}
      for (const set of sets) newSelected[set.uuid] = 1
      setSelected(newSelected)
    }
  }

  // Helper to delete one or more measurements sets
  const removeSelectedSets = async () => {
    let i = 0
    for (const uuid in selected) {
      i++
      await backend.removeSet(uuid)
      setLoadingStatus([
        true,
        <LoadingProgress val={i} max={selCount} msg="Removing measurements sets" key="linter" />,
      ])
    }
    setSelected({})
    setRefresh(refresh + 1)
    setLoadingStatus([true, 'Nailed it', true, true])
  }

  return (
    <div className="max-w-7xl xl:pl-4">
      <p className="text-center md:text-right">
        <Link
          className="daisy-btn daisy-btn-secondary capitalize w-full md:w-auto mr-2 hover:no-underline hover:text-primary-content no-hover-decoration"
          bottom
          primary
          href="/account/actions/import"
        >
          <UploadIcon className="w-6 h-6 text-secondary-content" />
          <span className="text-secondary-content">Import Measurements Sets</span>
        </Link>
        <button
          className="daisy-btn daisy-btn-primary capitalize w-full md:w-auto hover:no-underline hover:text-primary-content"
          onClick={() =>
            setModal(
              <ModalWrapper keepOpenOnClick>
                <NewSet />
              </ModalWrapper>
            )
          }
        >
          <PlusIcon />
          Create a new Measurements Set
        </button>
      </p>
      <div className="flex flex-row gap-2 border-b-2 mb-4 pb-4 mt-8 h-14 items-center">
        <input
          type="checkbox"
          className="daisy-checkbox daisy-checkbox-secondary"
          onClick={toggleSelectAll}
          checked={sets.length === selCount}
        />
        <button
          className="daisy-btn daisy-btn-error"
          onClick={removeSelectedSets}
          disabled={selCount < 1}
        >
          <TrashIcon /> {selCount} Measurements Sets
        </button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {sets.map((set, i) => (
          <div
            key={i}
            className={`flex flex-row items-start gap-1 border-2
          ${
            selected[set.uuid] ? 'border-solid border-secondary' : 'border-dotted border-base-300'
          } rounded-lg p-2`}
          >
            <label className="w-8 h-full shrink-0">
              <input
                type="checkbox"
                checked={selected[set.uuid] ? true : false}
                className="daisy-checkbox daisy-checkbox-secondary"
                onClick={() => toggleSelect(set.uuid)}
              />
            </label>
            <div className="w-full">
              <MsetCard
                control={control}
                href={`/account/data/sets/set?uuid=${set.uuid}`}
                set={set}
                size="md"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * A component to render a card of a single measurements set.
 *
 * This is a pure render component, you need to pass in the data.
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} [props.Link = false] - An optional framework-specific Link component
 * @param {string} [props.design = false] - An optional design name to check for required measurements in this set
 * @param {string} [props.href = false] - On optional href for the card to link to
 * @param {function} [props.onClick = false] - On optional onClick handler method
 * @param {object} props.set - The data of the measurements set
 * @param {string} [props.size = 'lg'] - Size of the card, one of lg, md, or sm
 * @param {bool} [props.useA = false] - Whether to use an A tag or a Link component for href
 * @returns {JSX.Element}
 */
export const MsetCard = ({
  Link = false,
  design = false,
  href = false,
  onClick = false,
  set,
  size = 'lg',
  useA = false,
}) => {
  if (!Link) Link = WebLink
  const sizes = {
    lg: 96,
    md: 48,
    sm: 36,
  }
  const s = sizes[size]

  const wrapperProps = {
    className: `bg-base-300 aspect-square h-${s} w-${s} mb-2 grow w-full
      hover:cursor-pointer border-0 opacity-80 hover:opacity-100
      mx-auto flex flex-col items-start text-center justify-between rounded-none md:rounded shadow`,
    style: {
      backgroundImage: `url(${imageStaticUrl({ type: 'set', id: set.uuid })})`,
      backgroundSize: 'cover',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: '50%',
    },
  }
  if (!set.img || set.img === 'default-avatar')
    wrapperProps.style.backgroundPosition = 'bottom right'

  let icon = <span></span>
  let missingMeasies = ''
  let linebreak = ''
  const maxLength = 75
  if (design) {
    const [hasMeasies, missing] = hasRequiredMeasurements(
      designMeasurements[design],
      set.measies,
      true
    )
    const iconClasses = 'w-8 h-8 p-1 rounded-full -mt-2 -ml-2 shadow'
    icon = hasMeasies ? (
      <OkIcon className={`${iconClasses} bg-success text-success-content`} stroke={4} />
    ) : (
      <NoIcon className={`${iconClasses} bg-error text-error-content`} stroke={3} />
    )
    if (missing.length > 0) {
      const translated = missing.map((m) => measurementsTranslations[m])
      let missingString = 'Missing:' + translated.join(', ')
      if (missingString.length > maxLength) {
        const lastSpace = missingString.lastIndexOf(', ', maxLength)
        missingString = missingString.substring(0, lastSpace) + ', and more...'
      }
      const measieClasses = 'font-normal text-xs'
      missingMeasies = <span className={`${measieClasses}`}>{missingString}</span>
      linebreak = <br />
    }
  }

  const inner = (
    <>
      {icon}
      <span className="bg-neutral/50 text-neutral-content px-4 w-full py-2 rounded rounded-t-none font-bold leading-5">
        {set.name}
        {linebreak}
        {missingMeasies}
      </span>
    </>
  )

  // Is it a button with an onClick handler?
  if (onClick)
    return (
      <button {...wrapperProps} onClick={() => onClick(set)}>
        {inner}
      </button>
    )

  // Returns a link to an internal page
  if (href && !useA)
    return (
      <Link {...wrapperProps} href={href}>
        {inner}
      </Link>
    )

  // Returns a link to an external page
  if (href && useA)
    return (
      <a {...wrapperProps} href={href}>
        {inner}
      </a>
    )

  // Returns a div
  return <div {...wrapperProps}>{inner}</div>
}
