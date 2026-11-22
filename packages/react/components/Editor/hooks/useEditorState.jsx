import set from 'lodash/set.js'
import { useCallback, useMemo, useRef, useSyncExternalStore } from 'react'
import { clone } from '@freesewing/utils'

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

const EMPTY = '-'
const EVENT = 'freesewing:editorstate'

/*
 * Encoding helpers (unicode-safe base64url)
 */
export function encodeHash(obj) {
  if (!obj || Object.keys(obj).length === 0) return ''
  const bytes = new TextEncoder().encode(JSON.stringify(obj))
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeHash(str) {
  const raw = (str || '').replace(/^#/, '')
  if (!raw) return {}
  try {
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/')
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4))
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    const obj = JSON.parse(new TextDecoder().decode(bytes))
    return obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : {}
  } catch {
    // FIXME: We should probably handle legacy hash URLS (v4) here
    return {}
  }
}

/*
 * URL to state
 */
const trimSlashes = (str = '') => str.replace(/^\/+|\/+$/g, '')

const decodeSegment = (seg) => {
  if (!seg || seg === EMPTY) return undefined
  try {
    return decodeURIComponent(seg)
  } catch {
    return seg
  }
}

const encodeSegment = (val) =>
  val === undefined || val === null || val === '' ? EMPTY : encodeURIComponent(val)

export function parseUrl(pathname, hash, prefix) {
  const base = trimSlashes(prefix)
  const path = trimSlashes(pathname)
  let rest = ''
  // Match on a segment boundary so /editors does not match /editor
  if (base === '') rest = path
  else if (path === base) rest = ''
  else if (path.startsWith(base + '/')) rest = path.slice(base.length + 1)

  const [design, view] = rest.split('/')
  const state = decodeHash(hash)
  // Keep design and view in path only (legacy used to have this in the hash)
  delete state.design
  delete state.view

  return { ...state, design: decodeSegment(design), view: decodeSegment(view) }
}

export function buildUrl(state = {}, prefix) {
  const { design, view, ...rest } = state
  const base = trimSlashes(prefix)
  const pathname = `${base ? '/' + base : ''}/${encodeSegment(design)}/${encodeSegment(view)}`
  const hash = encodeHash(rest)
  return { pathname, hash: hash ? `#${hash}` : '' }
}

/*
 * External store on top of the History API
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

// Strings compare by value, so this snapshot is stable between renders
const getSnapshot = () => window.location.pathname + window.location.hash
const getServerSnapshot = () => ''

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
    return parseUrl(pathname, hash, urlPrefix)
  }, [url, urlPrefix])

  // Lets functional updates chain correctly within a single tick
  const latest = useRef(state)
  latest.current = state

  // The (low level) state setter
  const setState = useCallback(
    (update) => {
      const prev = latest.current
      const next = typeof update === 'function' ? update(prev) : update
      const { pathname, hash } = buildUrl(next, urlPrefix)
      const target = pathname + window.location.search + hash
      const current = window.location.pathname + window.location.search + window.location.hash
      if (target === current) return

      const push =
        history === 'push' ||
        (history === 'auto' && (next.design !== prev.design || next.view !== prev.view))
      window.history[push ? 'pushState' : 'replaceState'](window.history.state, '', target)

      // Normalise so the next functional update sees what the URL holds
      latest.current = parseUrl(pathname, hash, urlPrefix)
      // pushState/replaceState emit no event, so tell all hook instances
      window.dispatchEvent(new Event(EVENT))
    },
    [urlPrefix, history]
  )

  // The state update factory adds method for high-level state manipulation
  // Even though we return the raw setState handler, we never use it
  const update = editorStateUpdateMethods({ state, setState, config })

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

  // A helper to handle multiple state updates in one call
  function stateMset(updates) {
    // Do not mutate the state object directly
    let newState = clone(state)
    // Process updates
    for (const update of updates) newState = stateSet(...update)
    // And return the new state
    return newState
  }

  return {
    // Settings hold an object, so we take a path
    settings: (path = null, val = null) => stateSet(path, val, 'settings'),
    // Helper to toggle SA on or off as that requires managing sa, samm, and sabool
    toggleSa: () => {
      let newState = clone(state)
      const sa = newState.settings?.samm || (newState.settings?.units === 'imperial' ? 15.3125 : 10)
      const { sabool } = newState.settings
      // This requires 3 changes
      return stateMset([
        ['sabool', sabool ? 0 : 1],
        ['sa', sabool ? 0 : sa],
        ['samm', sa],
      ])
    },
    // UI hold an object, so we take a path
    ui: (path = null, val = null) => stateSet(path, val, 'ui'),
    // Design holds a string only, so we only take its value only
    design: (val) => stateSet('design', val),
    // View holds a string only, so we only take its value only
    view: (val) => {
      // Only take valid view names
      if (!config.views.includes(val)) return state
      return stateSet('view', val)
    },
    // Pattern ID (pid)
    pid: (val) => stateSet('pid', val),
    // Control/UX setting
    pid: (val) => stateSet('ux', val),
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
