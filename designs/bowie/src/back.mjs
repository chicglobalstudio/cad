import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const back = {
  from: base,
  name: 'bowie.back',
  hide: { from: true },
  plugins: [pathUtilsPlugin],
  draft: ({ part, points, snippets, Snippet, Path, paths, expand, store, sa, macro }) => {
    paths.back = new Path()
      .move(points.cbwBottom)
      .join(paths.backBackWaistband.reverse())
      .line(points.sbBottom)
      .line(points.cbBottom)

    if (sa) {
      paths.backSa = macro('sa', {
        paths: [paths.back, null],
      }).unhide()
    }

    if (expand) {
      macro('grainline', {
        to: paths.back.start(),
        from: paths.back.end(),
        grainline: true,
      })
      macro('mirror', {
        mirror: [paths.back.start(), paths.back.end()],
        paths: sa ? ['back', 'backSa'] : ['back'],
        clone: true,
      })
    } else {
      macro('cutOnFold', { from: paths.back.start(), to: paths.back.end() })
      paths.back = paths.back.line(paths.back.start())
    }

    store.cutlist.addCut({ cut: 1, onfold: !expand })

    return part
  },
}
