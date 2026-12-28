import { cutReversible, draftRing, ringDimensions, ringTitle } from './shared.mjs'
import { profile } from './profile.mjs'

function draftAlanBrim(props) {
  const { macro, options, points, store, part } = props
  const headRadius = store.get('brimHeadRadius')
  const otherRadius = store.get('brimEdgeRadius')

  draftRing(props, headRadius, otherRadius)

  /*
   * Annotations
   */
  cutReversible(store, options.panels)

  macro('grainline', { from: points.outerMid, to: points.innerMid })

  ringTitle(props, { headRadius, otherRadius, nr: 3, title: 'brim' })

  ringDimensions(props)

  return part
}

export const brim = {
  name: 'alan.brim',
  after: profile,
  draft: draftAlanBrim,
}
