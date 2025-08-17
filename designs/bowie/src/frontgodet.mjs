import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'
import { godetPlugin } from '@freesewing/plugin-godet'

export const frontGodet = {
  from: base,
  name: 'bowie.frontGodet',
  plugins: [godetPlugin],
  draft: ({ part, points, paths, store, options, macro, expand }) => {
    const radius = store.get('bowie.frontRadius')
    const hem = store.get('sarah.hem')
    const godetLength = options.godetExtraLength ? options.godetExtraLength * radius : 0
    macro('godet', {
      from: points.fsTop,
      radius: radius,
      hem: hem,
      shape: options.godetShape,
      sweep: options.godetSweep,
      extraLength: godetLength,
      id: 'front',
    })
    store.cutlist.addCut({ cut: 2, onfold: !expand })
    return part
  },
}
