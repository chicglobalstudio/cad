import set from 'lodash/set.js'
import unset from 'lodash/unset.js'
import { useCallback, useMemo, useRef, useSyncExternalStore } from 'react'
import { clone, buildEditorUrl, parseEditorUrl } from '@freesewing/utils'

/*
 * This hooks keeps the editor state in the URL as such:
 *
 *   ${prefix}/${design}/${view}#${restOfTheStateEncoded}
 *
 * - design and view fall back to '-' when absent
 * - the rest of the state is JSON, base64url-encoded, in the hash
 *
 * We used to rely on jotai for this, and that worked fine.
 * However, it was keeping the entire state in the hash, and
 * in FreeSewing v5 we switched to keeping design and view in
 * the URL path to make the URLs a bit easier to read.
 *
 * As such, we needed a more flexible state sync approach, so
 * we rolled our own and dropped the Jotai dependency.
 */

// Perhaps we should move this to config?
const EVENT = 'freesewing:editorstate'

/**
 * Url state backend
 *
 * This holds the editor state, using the URL for storage.
 * It also provides helper methods to manipulate state.
 *
 * @param {object} props - All React props
 * @params {object} props.config - The editor config
 * @return {array} return - And array with get, set, and update methods
 */
export function useEditorState({ config = {} }) {
  // We do not expose this hook outside the Editor component,
  // so this should always be set, but let's make sure just in case
  const { urlPrefix = '/editor', history = 'auto' } = config

  // We use a native React hook to sync to the URL changes
  const url = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Our actual state object
  const state = useMemo(() => {
    if (!url) return { design: undefined, view: undefined }
    const hashAt = url.indexOf('#')
    const pathname = hashAt === -1 ? url : url.slice(0, hashAt)
    const hash = hashAt === -1 ? '' : url.slice(hashAt)
    return parseEditorUrl(pathname, hash, urlPrefix)
  }, [url, urlPrefix])

  // Lets functional updates chain correctly within a single tick
  const latest = useRef(state)
  latest.current = state

  // The (low level) state setter
  const setState = useCallback(
    (update) => {
      const prev = latest.current
      const next = typeof update === 'function' ? update(prev) : update
      const { pathname, hash } = buildEditorUrl(next, urlPrefix)
      const target = pathname + window.location.search + hash
      const current = window.location.pathname + window.location.search + window.location.hash
      if (target === current) return

      const push =
        history === 'push' ||
        (history === 'auto' && (next.design !== prev.design || next.view !== prev.view))
      window.history[push ? 'pushState' : 'replaceState'](window.history.state, '', target)

      // Normalise so the next functional update sees what the URL holds
      latest.current = parseEditorUrl(pathname, hash, urlPrefix)
      // pushState/replaceState emit no event, so tell all hook instances
      window.dispatchEvent(new Event(EVENT))
    },
    [urlPrefix, history]
  )

  // The state update factory adds method for high-level state manipulation
  const update = editorStateUpdateMethods({ state, setState, config })

  // Even though we return the raw setState handler, we typically never use it
  return [state, update, setState]
}

/*
 * This creates the helper object for state updates
 */
function editorStateUpdateMethods({ state, setState, config }) {
  // A helper to keep state updates DRY
  function stateSet(path, value, prefix = false) {
    const realPath = prefix ? statePrefixPath(prefix, path) : path
    // Do not mutate the state object directly
    setState((cur) => {
      const newState = clone(cur)
      // Update using lodash set
      set(newState, realPath, value)
      // And return the new state
      return newState
    })
  }
  // Same, but to clear values under path (so the default is used)
  function stateUnset(path, prefix = false) {
    const realPath = prefix ? statePrefixPath(prefix, path) : path
    // Do not mutate the state object directly
    setState((cur) => {
      const newState = clone(cur)
      // Update using lodash set
      unset(newState, realPath)
      // And return the new state
      return newState
    })
  }

  return {
    // Settings hold an object, so we take a path
    settings: (path = null, val = null) => {
      if (val === '__UNSET__') stateUnset(path, 'settings')
      else stateSet(path, val, 'settings')
    },
    // Helper to toggle SA on or off as that requires managing sa, samm, and sabool
    toggleSa: () => {
      const sa = state.settings?.samm || (state.settings?.units === 'imperial' ? 15.3125 : 10)
      const { sabool = false } = state.settings
      // This requires 3 changes
      stateSet('settings.sabool', sabool ? 0 : 1)
      stateSet('settings.sa', sabool ? 0 : sa)
      stateSet('settings.samm', sa)
    },
    // UI hold an object, so we take a path
    ui: (path = null, val = null) => {
      if (val === '__UNSET__') stateUnset(path, 'ui')
      else stateSet(path, val, 'ui')
    },
    // Design holds a string only, so we only take its value only
    design: (val) => {
      if (val === '__UNSET__') stateUnset('design')
      else stateSet('design', val)
    },
    // Only take valid view names into account
    view: (val) => {
      if (val === '__UNSET__') stateUnset('view')
      else if (config.views.includes(val)) stateSet('view', val)
    },
    // Pattern ID (pid)
    pid: (val) => {
      if (val === '__UNSET__') stateUnset('pid')
      else stateSet('pid', val)
    },
    // Control/UX setting
    ux: (val) => {
      if (val === '__UNSET__') stateUnset('ux')
      else stateSet('ux', val)
    },
    // Clear pattern settings, but keep measurements
    clearPattern: () =>
      stateSet('settings', {
        measurements: state.settings.measurements,
        // also keep the measurement set name in the metadata, since it belongs to the measurements.
        metadata: state.settings.metadata,
        // keep the selected units
        units: state.settings.units,
      }),
    // Use the raw state setting for a full wipe
    clearAll: () => setState({}),
  }
}

/*
 * We use React's external store hook on top of the browser's history API
 *
 * The subscribe function should subscribe to the store and return a function
 * that unsubscribes from it
 *
 * @param {function} callback - The event handler
 * @return {function} fn - The function to unsubscribe from the store
 */
function subscribe(callback) {
  window.addEventListener('popstate', callback)
  window.addEventListener('hashchange', callback)
  window.addEventListener(EVENT, callback)
  return () => {
    window.removeEventListener('popstate', callback)
    window.removeEventListener('hashchange', callback)
    window.removeEventListener(EVENT, callback)
  }
}

/*
 * This is required for the built-in React hook
 *
 * @return {string} - Snapshot
 */
function getSnapshot() {
  return window.location.pathname + window.location.hash
}

/*
 * This is to support SSR
 *
 * @return {string} - Snapshot
 */
function getServerSnapshot() {
  return ''
}

/**
 * Helper method to push a prefix to a state path
 *
 * @param {string} prefix - The prefix path to add
 * @param {string|array} path - The path to prefix either as array or a string in dot notation
 * @return {array} newPath - The prefixed path
 */
export function statePrefixPath(prefix, path) {
  if (!prefix) return path
  if (Array.isArray(path)) return [prefix, ...path]
  else return [prefix, ...String(path).split('.')]
}
