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
  grainline: true,
  force: false,
}

export const plugin = {
  name: about.id,
  version: about.version,
  macros: {
    godet: function (so, props) {
      const { store, points, paths, Path, sa, macro, expand } = props
      so = { ...macroDefaults, ...so }
      const ids = store.generateMacroIds(
        ['from', 'left', 'right', 'bottom', 'hem', 'lrm', 'seam', 'allowance', 'fold'],
        so.id
      )
      const { from, left, right, bottom, hem, lrm, seam, allowance, fold } = ids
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
          const sweep = expand ? godetSweep : godetSweep / 2
          points[bottom] = points[from].shift(-90, godetRadius)
          paths[bottom] = paths[bottom].circleSegment(sweep, points[from]).hide()
          break
        case 'squared':
          points[bottom] = points[lrm].shift(-90, points[lrm].dist(points[right]))
          paths[bottom] = paths[bottom].line(points[bottom]).hide()
          if (expand) paths[bottom] = paths[bottom].line(points[right]).hide()
          break
        case 'triangle':
          points[bottom] = points[lrm].clone()
          paths[bottom] = paths[bottom].line(points[expand ? right : lrm]).hide()
          break
        case 'kite':
          points[bottom] = points[lrm].shift(-90, so.extraLength)
          paths[bottom] = paths[bottom].line(points[bottom]).hide()
          if (expand) paths[bottom] = paths[bottom].line(points[right]).hide()
          break
      }

      paths[right] = new Path()
        .move(expand ? points[right] : points[bottom])
        .line(points[from])
        .hide()
      paths[left] = new Path().move(points[from]).line(points[left]).hide()

      paths[seam] = paths[left].join(paths[bottom]).join(paths[right]).close()

      macro('vd', {
        to: points[from],
        from: points[bottom],
        id: so.id,
        x: points[from].x + paperlessOffset,
      })

      macro('hd', {
        from: points[left],
        to: points[expand ? right : lrm],
        y: points[bottom].y + paperlessOffset,
        force: so.force,
        id: so.id,
      })

      if (sa) {
        paths[fold] = paths[bottom].offset(hemL).setClass('fabric help')
        paths[allowance] = pathUtilsPlugin.macros.sa(
          {
            paths: [
              paths[left],
              { p: paths[bottom], offset: hemL + sa },
              { p: paths[right], offset: expand ? sa : 0 },
            ],
            mode: so.shape === 'arc' ? 'corner' : 'cut',
          },
          props
        )
        paths[hem] = paths[fold].offset(sa).hide()
      }

      macro(expand ? 'grainline' : 'cutOnFold', {
        to: points[from],
        from: points[lrm],
        id: so.id,
        grainline: so.grainline,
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
