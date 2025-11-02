import { base } from './base.mjs'
import { godetPlugin } from '@freesewing/plugin-godet'

export const sideGodet = {
  from: base,
  name: 'bowie.sideGodet',
  plugins: [godetPlugin],
  draft: ({
    complete,
    expand,
    macro,
    options,
    paperless,
    part,
    points,
    Snippet,
    snippets,
    store,
  }) => {
    const radius = store.get('bowie.sideRadius')
    const hem = store.get('sarah.hem')
    const godetLength = options.godetExtraLength ? options.godetExtraLength * radius : 0
    const { bottom, left } = macro('godet', {
      from: points.sfwBottom,
      radius: radius,
      hem: hem,
      shape: options.godetShape,
      sweep: options.godetSweep,
      extraLength: godetLength,
      id: 'side',
    })
    store.cutlist.addCut({ cut: 2, onFold: !expand, from: 'contrast' })
    if (options.lined) store.cutlist.addCut({ cut: 2, onFold: !expand, from: 'lining' })

    snippets.sGodetTop = new Snippet('bnotch', points.sfwBottom)

    const sgd = points[bottom].dx(points[left])
    points.sgTitle = points[bottom].translate((sgd * 2) / 5, sgd / 2)

    points.sgLogo = points.sgTitle.shift(90, (-sgd * 2) / 5)
    snippets.logo = new Snippet('logo', points.sgLogo).scale(0.5)

    macro('title', {
      at: points.sgTitle,
      nr: 6,
      title: 'sideGodet',
      align: 'center',
      scale: 0.5,
    })

    if (expand && !paperless && complete) {
      points.sgMiniscale = points.sgTitle.shift(180, (sgd / 3) * 2)

      macro('miniscale', { at: points.sgMiniscale })
    }

    return part
  },
}
