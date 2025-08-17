import { base } from './base.mjs'
// import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'
// import { godetPlugin } from '@freesewing/plugin-godet'

export const backGodet = {
  from: base,
  name: 'bowie.backGodet',
  hide: { from: true },
  draft: ({ part, points, options, store, macro, expand }) => {
    const radius = store.get('bowie.backRadius')
    const hem = store.get('sarah.hem')
    const godetLength = options.godetExtraLength ? options.godetExtraLength * radius : 0
    macro('godet', {
      from: points.bsTop,
      radius: radius,
      hem: hem,
      shape: options.godetShape,
      sweep: options.godetSweep,
      extraLength: godetLength,
      id: 'back',
    })
    store.cutlist.addCut({ cut: 2, onfold: !expand })
    return part
  },
}
