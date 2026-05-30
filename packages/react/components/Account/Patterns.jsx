// Dependencies
import orderBy from 'lodash/orderBy.js'
import { capitalize, shortDate, shortUuid } from '@freesewing/utils'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import React, { useState, useEffect, useContext } from 'react'
import { useBackend } from '@freesewing/react/hooks/useBackend'
import { useSelection } from '@freesewing/react/hooks/useSelection'
// Components
import { TableWrapper } from '@freesewing/react/components/Table'
import { PatternCard } from '@freesewing/react/components/Account'
import { Link as WebLink } from '@freesewing/react/components/Link'
import { Uuid } from '@freesewing/react/components/Uuid'
import {
  BoolNoIcon,
  BoolYesIcon,
  PlusIcon,
  RightIcon,
  TrashIcon,
} from '@freesewing/react/components/Icon'

/**
 * A component to display and manage the list of patterns in the user's account
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @returns {JSX.Element}
 */
export const Patterns = ({ Link = false }) => {
  if (!Link) Link = WebLink

  // State
  const [patterns, setPatterns] = useState([])
  const [refresh, setRefresh] = useState(0)
  const [order, setOrder] = useState('id')
  const [desc, setDesc] = useState(false)

  // Hooks
  const backend = useBackend()
  const { setLoadingStatus, LoadingProgress } = useContext(LoadingStatusContext)
  const { count, selection, setSelection, toggle, toggleAll } = useSelection(patterns)

  // Effects
  useEffect(() => {
    const getPatterns = async () => {
      setLoadingStatus([true, 'Loading patterns from backend'])
      const [status, body] = await backend.getPatterns()
      if (status === 200) {
        const normalizedPatterns = body.patterns.map((pattern) => ({
          ...pattern,
          createdAt:
            typeof pattern.createdAt === 'number'
              ? new Date(pattern.createdAt).toISOString()
              : pattern.createdAt,
        }))
        setPatterns(normalizedPatterns)

        setLoadingStatus([true, 'Patterns loaded', true, true])
      } else setLoadingStatus([false, 'Failed to load patterns from backend', true, true])
    }
    getPatterns()
  }, [refresh])

  // Helper to delete one or more patterns
  const removeSelectedPatterns = async () => {
    let i = 0
    for (const pattern in selection) {
      i++
      await backend.removePattern(pattern)
      setLoadingStatus([
        true,
        <LoadingProgress val={i} max={count} msg="Removing patterns" key="linter" />,
      ])
    }
    setSelection({})
    setRefresh(refresh + 1)
    setLoadingStatus([true, 'Nailed it', true, true])
  }

  const fields = {
    uuid: '#',
    img: 'Image',
    name: 'Name',
    design: 'Design',
    createdAt: 'Date',
    public: 'Public',
  }

  return (
    <>
      <div className="flex flex-row flex-wrap gap-2 items-center justify-between mb-4">
        <button
          className="daisy-btn daisy-btn-error"
          onClick={removeSelectedPatterns}
          disabled={count < 1}
        >
          <TrashIcon /> {count} Patterns
        </button>
        <Link
          className="daisy-btn daisy-btn-primary capitalize w-full md:w-auto hover:text-primary-content"
          href="/editor/"
        >
          <span className="text-primary-content">
            <PlusIcon />
          </span>
          <span className="text-primary-content">Create a new pattern</span>
        </Link>
      </div>
      <TableWrapper>
        <table className="table table-auto">
          <thead className="border border-base-300 border-b-2 border-t-0 border-x-0">
            <tr className="">
              <th className="">
                <input
                  type="checkbox"
                  className="daisy-checkbox daisy-checkbox-secondary"
                  onClick={toggleAll}
                  checked={patterns.length === count}
                />
              </th>
              {Object.keys(fields).map((field) => (
                <th key={field}>
                  <button
                    className="daisy-btn daisy-btn-link capitalize px-0 underline hover:decoration-4 decoration-2 text-secondary"
                    onClick={() => (order === field ? setDesc(!desc) : setOrder(field))}
                  >
                    {fields[field]}{' '}
                    <RightIcon
                      stroke={3}
                      className={`w-4 h-4 ${desc ? '-' : ''}rotate-90 ${order === field ? '' : 'opacity-0'}`}
                    />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orderBy(patterns, order, desc ? 'desc' : 'asc').map((pattern, i) => (
              <tr key={i}>
                <td className="text-base font-medium">
                  <input
                    type="checkbox"
                    checked={selection[pattern.uuid] ? true : false}
                    className="daisy-checkbox daisy-checkbox-secondary"
                    onClick={() => toggle(pattern.uuid)}
                  />
                </td>
                <td className="text-base font-medium">
                  <Uuid uuid={pattern.uuid} />
                </td>
                <td className="text-base font-medium">
                  <PatternCard
                    href={`/account/data/patterns/pattern?uuid=${pattern.uuid}`}
                    pattern={pattern}
                    size="xs"
                    Link={Link}
                  />
                </td>
                <td className="text-base font-medium">
                  <Link
                    href={`/account/data/patterns/pattern?uuid=${pattern.uuid}`}
                    className="text-secondary underline decoration-2 hover:decoration-4"
                  >
                    {pattern.name}
                  </Link>
                </td>
                <td className="text-base font-medium">
                  <Link
                    href={`/designs/${pattern.design}`}
                    className="text-secondary underline decoration-2 hover:decoration-4"
                  >
                    {capitalize(pattern.design)}
                  </Link>
                </td>
                <td className="text-base font-medium">{shortDate(pattern.createdAt)}</td>
                <td className="text-base font-medium">
                  {pattern.public ? <BoolYesIcon /> : <BoolNoIcon />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrapper>
    </>
  )
}
