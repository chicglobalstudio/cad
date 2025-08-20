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
    expand,
  }) => {
    const godetRadius = store.get('gale.godetRadius')
    const godetSweep = options.godetSweep
    const hem = store.get('sarah.hem')
    points.godetCenter = points.cbBottom.shift(90, godetRadius)
    const godetLength = options.godetExtraLength ? options.godetExtraLength * godetRadius : 0

    const { bottom, left } = macro('godet', {
      from: points.godetCenter,
      sweep: godetSweep,
      hem: hem,
      shape: options.godetShape,
      radius: godetRadius,
      extraLength: godetLength,
    })

    const gd = points[bottom].dx(points[left])
    points.gTitle = points[bottom].translate((gd * 2) / 5, gd / 2)

    points.gLogo = points.gTitle.shift(90, (-gd * 2) / 5)
    snippets.logo = new Snippet('logo', points.gLogo).scale(0.5)

    macro('title', {
      at: points.gTitle,
      nr: 3,
      title: 'backGodet',
      align: 'center',
      scale: 0.5,
    })

    if (expand && !paperless && complete) {
      points.gMiniscale = points.gTitle.shift(180, (bgd / 3) * 2)

      macro('miniscale', { at: points.gMiniscale })
    }

    return part
  },
}
