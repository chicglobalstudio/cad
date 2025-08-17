import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'
import { godetPlugin } from '@freesewing/plugin-godet'

export const sideGodet = {
  from: base,
  name: 'bowie.sideGodet',
  hide: { from: true },
  draft: ({ part, points, options, store, macro, expand }) => {
    const radius = store.get('bowie.sideRadius')
    const hem = store.get('sarah.hem')
    const godetLength = options.godetExtraLength ? options.godetExtraLength * radius : 0
    macro('godet', {
      from: points.sfwBottom,
      radius: radius,
      hem: hem,
      shape: options.godetShape,
      sweep: options.godetSweep,
      extraLength: godetLength,
      id: 'side',
    })
    store.cutlist.addCut({ cut: 2, onfold: !expand })
    return part
  },
}
