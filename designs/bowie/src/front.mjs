import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const front = {
  from: base,
  name: 'bowie.front',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({ part, paths, Path, expand, store, sa, points, macro }) => {
    paths.front = new Path()
      .move(points.fsTop)
      .join(paths.ffWaistband.reverse())
      .line(points.cfBottom)
      .line(points.sfBottom)

    if (sa) {
      paths.frontSa = macro('sa', {
        paths: [paths.front, null],
      }).unhide()
    }

    if (expand) {
      macro('grainline', {
        to: paths.front.start(),
        from: paths.front.end(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.front.start(), paths.front.end()],
        paths: sa ? ['front', 'frontSa'] : ['front'],
        clone: true,
      })
    } else {
      macro('cutOnFold', { from: paths.front.start(), to: paths.front.end() })
      paths.front = paths.front.line(paths.front.start())
    }

    store.cutlist.addCut({ cut: 1, onfold: !expand })
    return part
  },
}
