import { base } from './base.mjs'
import { godetPlugin } from '@freesewing/plugin-godet'

export const frontGodet = {
  from: base,
  name: 'bowie.frontGodet',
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
    const radius = store.get('bowie.frontRadius')
    const hem = store.get('sarah.hem')
    const godetLength = options.godetExtraLength ? options.godetExtraLength * radius : 0
    const { bottom, left } = macro('godet', {
      from: points.fsTop,
      radius: radius,
      hem: hem,
      shape: options.godetShape,
      sweep: options.godetSweep,
      extraLength: godetLength,
      id: 'front',
    })
    store.cutlist.addCut({ cut: 2, onFold: !expand, from: 'contrast' })
    if (options.lined) store.cutlist.addCut({ cut: 1, onFold: !expand, from: 'lining' })

    snippets.fGodetTop = new Snippet('notch', points.fsTop)

    const fgd = points[bottom].dx(points[left])
    points.fgTitle = points[bottom].translate((fgd * 2) / 5, fgd / 2)

    points.fgLogo = points.fgTitle.shift(90, (-fgd * 2) / 5)
    snippets.logo = new Snippet('logo', points.fgLogo).scale(0.5)

    macro('title', {
      at: points.fgTitle,
      nr: 4,
      title: 'frontGodet',
      align: 'center',
      scale: 0.5,
    })

    if (expand && !paperless && complete) {
      points.fgMiniscale = points.fgTitle.shift(180, (fgd / 3) * 2)

      macro('miniscale', { at: points.fgMiniscale })
    }

    return part
  },
}
