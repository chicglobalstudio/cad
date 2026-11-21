// Dependencies
import { imageCdnUrl, horFlexClasses, editorUrl } from '@freesewing/utils'
import { urls, control as controlConfig } from '@freesewing/config'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
import { ModalContext } from '@freesewing/react/context/Modal'
// Hooks
import React, { useState, useEffect, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import Markdown from 'react-markdown'
import { Link as WebLink } from '@freesewing/react/components/Link'
import { CloneIcon, FreeSewingIcon, ShowcaseIcon } from '@freesewing/react/components/Icon'
import { TimeAgo } from '@freesewing/react/components/Time'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { Uuid } from '@freesewing/react/components/Uuid'
import { BadgeLink, PatternCard } from '@freesewing/react/components/Account'

/**
 * A component to view a public pattern
 *
 * @component
 * @param {object} props - All component props
 * @param {number} props.uuid - The pattern ID to load
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @returns {JSX.Element}
 */
export const PublicPattern = ({ uuid, Link }) => {
  if (!Link) Link = WebLink
  // Hooks
  const { account, control } = useAccount()
  const { setLoadingStatus } = useContext(LoadingStatusContext)
  const backend = useBackend()

  // Context
  const { setModal } = useContext(ModalContext)

  const [pattern, setPattern] = useState()
  const [notFound, setNotFound] = useState(false)

  // Effect
  useEffect(() => {
    const getPattern = async () => {
      setLoadingStatus([true, 'Loading pattern from backend'])
      const [status, body] = await backend.getPublicPattern(uuid)
      if (status === 200) {
        setPattern(body)
        setLoadingStatus([true, 'Loaded pattern', true, true])
      } else if (status === 404) {
        setNotFound(true)
        setLoadingStatus([true, 'Not Found', true, false])
      } else {
        setLoadingStatus([true, 'An error occured. Please report this', true, false])
      }
    }
    if (uuid) getPattern()
  }, [uuid])

  const clone = async () => {
    setLoadingStatus([true, 'Cloning pattern'])
    // Compile data
    const data = { ...pattern }
    delete data.uuid
    delete data.createdAt
    delete data.data
    delete data.userId
    delete data.img
    data.name += ' (clone)'
    const [status, body] = await backend.createPattern(data)
    if (status === 201 && body.result === 'created') {
      setLoadingStatus([true, 'Loading newly created pattern', true, true])
      window.location = `/account/data/patterns/pattern?uuid=${body.pattern.uuid}`
    } else setLoadingStatus([true, 'We failed to create this pattern', true, false])
  }

  if (notFound) return <div>Pattern not found</div>

  if (!pattern) return null

  const header = <PatternHeader {...{ pattern, Link, account, setModal, clone, backend }} />

  return (
    <div className="w-full">
      {header}
      {control >= controlConfig.account.patterns.notes && (
        <>
          <h3>Notes</h3>
          <Markdown>{pattern.notes}</Markdown>
        </>
      )}
    </div>
  )
}

/**
 * Helper component to show the pattern title, image, and various buttons
 */
const PatternHeader = ({ pattern, Link, account, setModal, clone, backend }) => (
  <>
    <h2>{pattern.name}</h2>
    <div className="flex flex-row flex-wrap gap-2 text-sm items-center mb-2">
      <Uuid uuid={pattern.uuid} />
      <KeyVal
        k="Created"
        val={<TimeAgo iso={new Date(pattern.createdAt).toISOString()} />}
        copyVal={new Date(pattern.createdAt).toISOString()}
        color="secondary"
      />
      <KeyVal
        k="Updated"
        val={<TimeAgo iso={new Date(pattern.updatedAt).toISOString()} />}
        copyVal={new Date(pattern.updatedAt).toISOString()}
        color="secondary"
      />
    </div>
    <div className="flex flex-wrap md:flex-nowrap flex-row gap-2 w-full">
      <div className="w-full md:w-96 shrink-0">
        <PatternCard pattern={pattern} size="md" Link={Link} />
      </div>
      <div className="flex flex-col justify-end gap-2 mb-2 grow">
        {account.control > 3 ? (
          <div className="flex flex-row gap-2 items-center">
            <BadgeLink label="JSON" href={`${backend.url}/patterns/${pattern.uuid}.json`} />
            <BadgeLink label="YAML" href={`${backend.url}/patterns/${pattern.uuid}.yaml`} />
          </div>
        ) : (
          <span></span>
        )}
        <button
          onClick={() =>
            setModal(
              <ModalWrapper flex="col" justify="top lg:justify-center" slideFrom="right">
                <img src={imageCdnUrl({ type: 'pattern', id: pattern.uuid })} />
              </ModalWrapper>
            )
          }
          className={`btn btn-secondary btn-outline ${horFlexClasses}`}
        >
          <ShowcaseIcon />
          Show Image
        </button>
        <button
          onClick={() => (window.location = editorUrl({ pattern, includeMeasurements: true }))}
          className={`btn btn-primary ${horFlexClasses}`}
        >
          <FreeSewingIcon /> View Pattern
        </button>
        {account.control > 3 && account.username ? (
          <button className={`btn btn-primary btn-outline ${horFlexClasses}`} onClick={clone}>
            <CloneIcon /> Clone Pattern
          </button>
        ) : null}
      </div>
    </div>
  </>
)
