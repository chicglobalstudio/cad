import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const sideBack = {
  from: base,
  name: 'bowie.sideBack',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({ part, paths, Path, points, expand, sa, complete, macro, store }) => {
    paths.backSide = new Path()
      .move(points.bsTop)
      .join(paths.backSideWaistband.reverse())
      .join(paths.sideBack.reverse())
      .line(points.sbBottom)
      .close()

    if (sa) {
      paths.bsSa = macro('sa', {
        paths: [paths.backSide],
      })
    }

    const offset = points.sbBottom.dist(points.sideBottom) / 2
    macro('grainline', {
      to: points.bsTop.shift(0, offset),
      from: points.sbBottom.shift(0, offset),
    })

    store.cutlist.addCut({ cut: 2 })
    return part
  },
}
