// This is what we use as a placeholder for missing dynamic URL segments
const EMPTY = '-'

/*
 * This takes a URL and parses it into the editor state
 *
 * @params {string} pathname - The pathname property of a URL object
 * @params {string} hash - The hash property of a URL object
 * @params {string} prefix - The editor's URL prefix from the editor config
 * @return {object} state - The complete editor state
 */
export function parseEditorUrl(pathname, hash, prefix = '/editor') {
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

/*
 * This takes the editor state or stored pattern data and turns it into a URL
 *
 * @params {object} data - The editor state or stored pattern data
 * @params {string} prefix - The editor's URL prefix from the editor config
 * @params {boolean} asUrl - Merge the pathname and hash into a relative URL
 * @return {object|string} url - The editor URL
 */
export function buildEditorUrl(data = {}, prefix = '/editor', asUrl = false) {
  let { design, view, ...rest } = data

  if (typeof rest?.settings === 'string') {
    try {
      rest.settings = JSON.parse(rest.settings)
    } catch (err) {
      console.log(err)
    }
  }
  const base = trimSlashes(prefix)
  const pathname = `${base ? '/' + base : ''}/${encodeSegment(design)}/${encodeSegment(view)}`
  const hash = encodeHash(rest)
  return asUrl ? `${pathname}#${hash}` : { pathname, hash: hash ? `#${hash}` : '' }
}

/*
 * Strip start/end slashes from URL
 *
 * Used in dealing with editor state/url
 *
 * @param {string} url - The relative URL to strip slashed from
 * @return {string} trimmerd - The trimmed URL
 */
function trimSlashes(str = '') {
  return str.replace(/^\/+|\/+$/g, '')
}

/*
 * Encodes the hash data as base64
 *
 * @param {object} obj - The data to encode
 * @return {string} str - The base64-encoded input data
 */
function encodeHash(obj) {
  if (!obj || Object.keys(obj).length === 0) return ''
  const bytes = new TextEncoder().encode(JSON.stringify(obj))
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/*
 * Decodes the hash data from base64
 *
 * @param {string} str - The base64-encoded data
 * @return {object} obj - The decoded data
 */
function decodeHash(str) {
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
 * Decodes a URL segment
 *
 * @param {string} seg - The URL segment to decode
 * @return {string} dec - The decoded segment
 */
function decodeSegment(seg) {
  if (!seg || seg === EMPTY) return undefined
  try {
    return decodeURIComponent(seg)
  } catch {
    return seg
  }
}

/*
 * Encodes a URL segment
 *
 * @param {string} seg - The URL segment to encode
 * @return {string} enc - The encoded segment
 */
function encodeSegment(val) {
  return val === undefined || val === null || val === '' ? EMPTY : encodeURIComponent(val)
}
