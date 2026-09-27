// Dependencies
import { imageCdnUrl, hasRequiredMeasurements, orderBy } from '@freesewing/utils'
// Hooks
import React, { useState, useEffect } from 'react'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Popout } from '@freesewing/react/components/Popout'
import { SetCard } from '@freesewing/react/components/Set'

export const UserSetPicker = ({
  Design,
  clickHandler,
  missingClickHandler,
  size = 'lg',
  config,
}) => {
  // Hooks
  const backend = useBackend()

  // State (local)
  const [sets, setSets] = useState({})

  // Effects
  useEffect(() => {
    const getSets = async () => {
      const [status, body] = await backend.getSets()
      if (status === 200 && body.result === 'success') {
        const all = {}
        for (const set of body.sets) all[set.uuid] = set
        setSets(all)
      }
    }
    getSets()
  }, [backend])
  let hasSets = false
  const okSets = []
  const lackingSets = []
  if (Object.keys(sets).length > 0) {
    hasSets = true
    for (const setId in sets) {
      const [hasMeasies] = hasRequiredMeasurements(Design, sets[setId].measies)
      if (hasMeasies) okSets.push(sets[setId])
      else lackingSets.push(sets[setId])
    }
  }

  if (!hasSets)
    return (
      <div className="w-full max-w-3xl mx-auto">
        <Popout type="tip">
          <h5> You do not (yet) have any of your own measurements sets</h5>
          <p>
            You can store your measurements as a measurements set, after which you can generate as
            many patterns as you want for them.
          </p>
          {config.hrefNewSet ? (
            <a
              href={config.hrefNewSet}
              className="btn btn-accent capitalize"
              target="_BLANK"
              rel="noreferrer"
            >
              Create a new measurements set
            </a>
          ) : null}
          <p className="text-sm">
            Because our patterns are bespoke, we strongly suggest you take accurate measurements.
          </p>
        </Popout>
      </div>
    )

  return (
    <>
      {okSets.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 mt-4">
          {okSets.map((set) => (
            <SetCard
              href={false}
              design={Design.designConfig.data.id}
              {...{ set, Design, config }}
              onClick={clickHandler}
              key={set.id}
              size={size}
            />
          ))}
        </div>
      )}
      {lackingSets.length > 0 ? (
        <div className="my-4">
          <Popout type="note">
            <h5>
              Some of your measurements sets lack the measurements required to generate this pattern
            </h5>
          </Popout>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {lackingSets.map((set) => (
              <SetCard
                {...{ set, Design }}
                design={Design.designConfig.data.id}
                onClick={missingClickHandler}
                href={false}
                key={set.id}
                size={size}
              />
            ))}
          </div>
        </div>
      ) : null}
    </>
  )
}

export const BookmarkedSetPicker = ({
  Design,
  config,
  clickHandler,
  missingClickHandler,
  size = 'lg',
}) => {
  // Hooks
  const backend = useBackend()

  // State (local)
  const [sets, setSets] = useState({})

  // Effects
  useEffect(() => {
    const getBookmarks = async () => {
      const [status, body] = await backend.getBookmarks()
      const loadedSets = {}
      if (status === 200 && body.result === 'success') {
        const setsRE = /\/set(\?uuid=|s\/)([a-z0-9-]+)$/
        const unique_uuids = new Set()
        for (const bookmark of body.bookmarks.filter((bookmark) => bookmark.type === 'set')) {
          const match = bookmark.url.match(setsRE)
          if (match) unique_uuids.add(match[2])
        }
        for (const uuid of unique_uuids) {
          try {
            const [status, body] = await backend.getSet(uuid)
            if (status === 200 && body.result === 'success') {
              const [hasMeasies] = hasRequiredMeasurements(Design, body.set.measies)
              loadedSets[body.set.uuid] = { ...body.set, hasMeasies }
            }
          } catch (err) {
            console.log(err)
          }
        }
      }
      setSets(loadedSets)
    }
    getBookmarks()
  }, [])

  const okSets = Object.values(sets).filter((set) => set.hasMeasies)
  const lackingSets = Object.values(sets).filter((set) => !set.hasMeasies)

  return (
    <>
      {okSets.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {okSets.map((set) => (
            <SetCard
              href={false}
              {...{ set, Design, config }}
              design={Design.designConfig.data.id}
              onClick={clickHandler}
              key={set.id}
              size={size}
            />
          ))}
        </div>
      )}
      {lackingSets.length > 0 && (
        <div className="my-4">
          <Popout type="note">
            <h5>
              Some of these measurements sets lack the measurements required to generate this
              pattern
            </h5>
          </Popout>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {lackingSets.map((set) => (
              <SetCard
                href={false}
                {...{ set, Design }}
                design={Design.designConfig.data.id}
                onClick={missingClickHandler}
                key={set.id}
                size={size}
              />
            ))}
          </div>
        </div>
      )}
      {okSets.length < 1 && lackingSets.length < 1 ? (
        <Popout type="note">
          <h5>You do not seem to have any bookmarked measurements sets</h5>
        </Popout>
      ) : null}
    </>
  )
}

export const CuratedSetPicker = ({ clickHandler }) => {
  // Hooks
  const backend = useBackend()

  // State (local)
  const [sets, setSets] = useState([])

  // Effects
  useEffect(() => {
    const getSets = async () => {
      const [status, body] = await backend.getCuratedSets()
      if (status === 200 && body.result === 'success') {
        const allSets = {}
        for (const set of body.curatedSets) allSets[set.uuid] = set
        setSets(allSets)
      }
    }
    getSets()
  }, [])

  return (
    <div className="max-w-7xl">
      <CuratedMeasurementsSetLineup
        clickHandler={clickHandler}
        sets={orderBy(sets, 'height', 'asc')}
      />
    </div>
  )
}

export const CuratedMeasurementsSetLineup = ({ sets = [], clickHandler }) => (
  <div
    className={`w-full flex flex-row ${
      sets.length > 1 ? 'justify-start px-8' : 'justify-center'
    } overflow-x-scroll`}
    style={{
      backgroundImage: `url(https://static.freesewing.eu/ui/lineup-backdrop.svg)`,
      width: 'auto',
      backgroundSize: 'auto 100%',
      backgroundRepeat: 'repeat-x',
    }}
  >
    {sets.map((set) => {
      const props = {
        className:
          'aspect-1/3 w-auto h-96 bg-transparent border-0 hover:cursor-pointer hover:bg-secondary/20',
        style: {
          backgroundImage: `url(${imageCdnUrl({ type: 'cset', id: set.uuid })})`,
          width: 'auto',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
        },
        onClick: () => clickHandler(set),
      }

      return (
        <div className="flex flex-col items-center" key={set.id}>
          <button {...props} key={set.id}></button>
          <b>{set.nameEn}</b>
        </div>
      )
    })}
  </div>
)
