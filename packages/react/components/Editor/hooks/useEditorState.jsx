// Dependenicies
import { atomWithHash, atomWithLocation } from 'jotai-location'
import { stateUpdateFactory, getDesignFromUrl, getViewFromUrl } from '../lib/index.jsx'
// Hooks
import { useAtom } from 'jotai'
import { useMemo, useEffect } from 'react'

/*
 * Set up the atom
 */
const hashAtom = atomWithHash('s', { setHash: 'replaceState' })
const locationAtom = atomWithLocation({
  replace: true,
})

/**
 * Url state backend
 *
 * This holds the editor state, using session storage.
 * It also provides helper methods to manipulate state.
 *
 * @param {object} props - All React props
 * @params {object} props.init - Initial pattern settings
 * @params {function} props.setEphemeralState - Method to set the ephemeral state
 * @params {object} props.config - The editor config
 * @param {object} [props.urlParams = {}] - An object of URL parameters when using dynamic routing with config.urlPrefix
 * @return {array} return - And array with get, set, and update methods
 */
export const useEditorState = ({ init = {}, setEphemeralState, config, urlParams = false }) => {
  const [hashState, setHashState] = useAtom(hashAtom)
  const [locationState, setLocationState] = useAtom(locationAtom)

  // Merge state
  const state = {
    ...hashState,
    design: getDesignFromUrl(config, hashState),
    view: getViewFromUrl(config, hashState),
  }

  const update = useMemo(
    () =>
      stateUpdateFactory({
        state,
        hashState,
        setHashState,
        locationState,
        setLocationState,
        setEphemeralState,
        config,
        locationState,
      }),
    [setHashState, setLocationState]
  )

  /*
   * Set the initial state
   */
  useEffect(() => {
    // Handle hash state on a hard reload or cold start
    if (typeof URLSearchParams !== 'undefined') {
      try {
        const data = getHashData()
        if (typeof data.s === 'object') setHashState(data.s)
        else setHashState(init)
      } catch (err) {
        console.log(err)
        setHashState(init)
      }
    }
    // Handle location state on a hard reload or cold start
    if (config.urlPrefix) {
      if (urlParams.design) update.design(urlParams.design)
      if (urlParams.view) update.view(urlParams.view)
    }
  }, [])

  return {
    state,
    hashState,
    locationState,
    setHashState,
    setLocationState,
    update,
  }
}

function getHashData() {
  if (!window) return false

  const hash = window.location.hash
    .slice(1)
    .split('&')
    .map((chunk) => chunk.split('='))
  const data = {}
  for (const [key, val] of hash) {
    data[key] = JSON.parse(decodeURIComponent(decodeURI(val)))
  }

  return data
}
