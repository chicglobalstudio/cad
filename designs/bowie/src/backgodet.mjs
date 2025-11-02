import { base } from './base.mjs'
import { godetPlugin } from '@freesewing/plugin-godet'

export const backGodet = {
  from: base,
  name: 'bowie.backGodet',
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
    const radius = store.get('bowie.backRadius')
    const hem = store.get('sarah.hem')
    const godetLength = options.godetExtraLength ? options.godetExtraLength * radius : 0
    const { bottom, left } = macro('godet', {
      from: points.bsTop,
      radius: radius,
      hem: hem,
      shape: options.godetShape,
      sweep: options.godetSweep,
      extraLength: godetLength,
      id: 'back',
    })
    store.cutlist.addCut({ cut: 2, onFold: !expand, from: 'contrast' })
    if (options.lined) store.cutlist.addCut({ cut: 2, onFold: !expand, from: 'lining' })

    snippets.bGodetTop = new Snippet('notch', points.bsTop)

    const bgd = points[bottom].dx(points[left])
    points.bgTitle = points[bottom].translate((bgd * 2) / 5, bgd / 2)

    points.bgLogo = points.bgTitle.shift(90, (-bgd * 2) / 5)
    snippets.logo = new Snippet('logo', points.bgLogo).scale(0.5)

    macro('title', {
      at: points.bgTitle,
      nr: 8,
      title: 'backGodet',
      align: 'center',
      scale: 0.5,
    })

    if (expand && !paperless && complete) {
      points.bgMiniscale = points.bgTitle.shift(180, (bgd / 3) * 2)

      macro('miniscale', { at: points.bgMiniscale })
    }

    return part
  },
}
