import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const sideFront = {
  from: base,
  name: 'bowie.sideFront',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({ part, paths, Path, points, expand, sa, complete, macro, store }) => {
    paths.frontSide = new Path()
      .move(points.fsTop)
      .join(paths.fsWaistband)
      .join(paths.sideFrontBottom)
      .line(points.sfBottom)
      // .join(paths.fsWaistband)
      .close()

    if (sa) {
      paths.fsSa = macro('sa', {
        paths: [paths.frontSide],
      })
    }

    // const offset = points.sfBottom.dist(points.sideBottom)/2
    // macro('grainline', {
    //   to: points.fsTop.shift(0, offset),
    //   from: points.sfBottom.shift(0, offset),
    // })

    store.cutlist.addCut({ cut: 2 })
    return part
  },
}
