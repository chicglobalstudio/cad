import about from '../about.json' with { type: 'json' }
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

/*
 * This is plugin-godet
 *
 * This skeleton file was auto-generated.
 * For help on writing plugins, see the plugin guide at:
 * https://freesewing.dev/guides/plugins/
 */

const macroDefaults = {
  shape: 'arc',
  paperlessOffset: 15,
  extraLength: 0,
  sweep: 30,
  id: 'godet',
  hem: 30,
}

export const plugin = {
  name: about.id,
  version: about.version,
  macros: {
    godet: function (so, { store, points, paths, Path, sa, complete, macro }) {
      so = { ...macroDefaults, ...so }
      const ids = store.generateMacroIds(
        ['from', 'left', 'right', 'bottom', 'hem', 'lrm', 'seam', 'allowance'],
        so.id
      )
      const { from, left, right, bottom, hem, lrm, seam, allowance } = ids
      const godetRadius = so.radius
      const godetSweep = so.sweep
      const hemL = so.hem
      const paperlessOffset = so.paperlessOffset
      points[from] = so.from.clone()
      points[left] = points[from].shift(-90 - godetSweep / 2, godetRadius)
      points[right] = points[from].shift(-90 + godetSweep / 2, godetRadius)
      points[lrm] = points[left].shiftFractionTowards(points[right], 0.5)

      paths[bottom] = new Path().move(points[left])
      switch (so.shape) {
        default:
        case 'arc':
          points[bottom] = points[from].shift(-90, godetRadius)
          paths[bottom] = paths[bottom].circleSegment(godetSweep, points[from]).hide()
          break
        case 'squared':
          points[bottom] = points[lrm].shift(-90, points[lrm].dist(points[right]))
          paths[bottom] = paths[bottom].line(points[bottom]).line(points[right]).hide()
          break
        case 'triangle':
          points[bottom] = points[lrm].clone()
          paths[bottom] = paths[bottom].line(points[right]).hide()
          break
        case 'kite':
          points[bottom] = points[lrm].shift(-90, so.extraLength)
          paths[bottom] = paths[bottom].line(points[bottom]).line(points[right]).hide()
          break
      }

      paths[right] = new Path().move(points[right]).line(points[from]).hide()
      paths[left] = new Path().move(points[from]).line(points[left]).hide()

      paths[seam] = paths[left].join(paths[bottom]).join(paths[right]).close()

      macro('ld', {
        from: points[from],
        to: points[left],
        d: paperlessOffset,
      })

      if (complete) {
        macro('hd', {
          from: points[left],
          to: points[right],
          y: points[left].y + paperlessOffset,
          force: true,
          id: so.id,
        })
      }

      if (sa) {
        paths[allowance] = macro('sa', {
          paths: [paths[left], { p: paths[bottom], offset: hemL }, paths[right]],
          mode: so.shape === 'arc' ? 'corner' : 'cut',
        })
      }

      macro('grainline', {
        from: points[from],
        to: points[lrm],
        id: so.id,
      })

      return ids
    },
  },
}

/*
 * More specifically named exports
 */
export const godetPlugin = plugin
export const pluginGodet = plugin
