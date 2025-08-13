import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'
import { godetPlugin } from '@freesewing/plugin-godet'

export const godet = {
  name: 'gale.godet',
  from: base,
  plugins: [pathUtilsPlugin, godetPlugin],
  draft: ({
    points,
    Path,
    paths,
    options,
    sa,
    macro,
    part,
    store,
    snippets,
    Snippet,
    complete,
    measurements,
    paperless,
  }) => {
    const godetRadius = store.get('gale.godetRadius')
    const godetSweep = options.godetSweep
    console.log(options)
    const hem = store.get('sarah.hem')
    points.godetCenter = points.cbBottom.shift(90, godetRadius)
    const godetLength = options.godetExtraLength ? options.godetExtraLength * godetRadius : 0

    macro('godet', {
      from: points.godetCenter,
      sweep: godetSweep,
      hem: hem,
      shape: options.godetShape,
      radius: godetRadius,
      extraLength: godetLength,
    })

    points.gtitle = points.godetCenter.shift(-90, (godetRadius * 2) / 3)

    points.glogo = points.gtitle.shiftFractionTowards(points.godetCenter, 0.6)
    snippets.logo = new Snippet('logo', points.glogo).scale(0.5)

    macro('title', {
      at: points.gtitle,
      nr: 3,
      title: 'godet',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.miniscale = points.godetCenter.shift(0, options.paperlessOffset * 2)

      macro('miniscale', { at: points.miniscale })
    }

    return part
  },
}
