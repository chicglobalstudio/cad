import { base } from './base.mjs'

export const gusset = {
  name: 'umbra.gusset',
  from: base,
  after: ['front', 'back'],
  draft: draftUmbraGusset,
}

/*
 * This drafts the front of Umbra, or rather recycles what's needed from base
 */
function draftUmbraGusset({
  Point,
  Path,
  points,
  paths,
  store,
  sa,
  Snippet,
  snippets,
  options,
  expand,
  macro,
  units,
  part,
}) {
  if (options.frontLining) return part.hide()

  return part
}
