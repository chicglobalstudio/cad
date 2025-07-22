import { base as sarahBase } from '@freesewing/sarah'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const godet = {
  name: 'gale.godet',
  from: sarahBase,
  // hide: { from: true },
  measurements: [],
  plugins: [pathUtilsPlugin],
  options: {
    godetRadius: {
      pct: 50,
      min: 0,
      max: 100,
      toAbs: (val, { measurements }, mergeOptions) => {
        return val * (mergeOptions.length * measurements.waistToFloor - measurements.waistToSeat)
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return (
          Math.round(
            (10000 * val) /
              (mergeOptions.length * measurements.waistToFloor - measurements.waistToSeat)
          ) / 10000
        )
      },
      menu: 'style',
    },
    godetSweep: {
      deg: 45,
      min: 0,
      max: 360,
      menu: 'style',
    },
    cutBackOnFold: {
      bool: false,
      menu: 'style',
    },
  },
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
  }) => {
    const length = options.length * measurements.waistToFloor
    const godetRadius = options.godetRadius * (length - measurements.waistToSeat)
    const godetSweep = options.godetSweep
    const hem = store.get('sarah.hem')
    points.godetCenter = points.cbBottom.shift(90, godetRadius)
    points.godetLeft = points.godetCenter.shift(-90 - godetSweep / 2, godetRadius)

    paths.godetSegment = new Path()
      .move(points.godetLeft)
      .circleSegment(godetSweep, points.godetCenter)
      .hide()

    points.godetRight = paths.godetSegment.end()

    paths.gright = new Path().move(points.godetRight).line(points.godetCenter).hide()
    paths.gleft = new Path().move(points.godetCenter).line(points.godetLeft).hide()

    paths.godet = paths.gleft.join(paths.godetSegment).join(paths.gright).close()

    macro('ld', {
      from: points.godetCenter,
      to: points.godetLeft,
      d: options.paperlessOffset,
    })

    if (sa) {
      paths.sa = macro('sa', { paths: ['gleft', { p: paths.godetSegment, offset: hem }, 'gright'] })
    }

    macro('grainline', {
      from: points.godetCenter,
      to: points.cbBottom,
    })

    points.gtitle = points.godetCenter.shift(-90, (godetRadius * 2) / 3)

    points.glogo = points.gtitle.shift(90, 100)
    snippets.logo = new Snippet('logo', points.glogo)

    macro('title', {
      at: points.gtitle,
      nr: 3,
      title: 'Godet',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.miniscale = points.__macro_title_title_notes.shift(-90, options.paperlessOffset)

      macro('miniscale', { at: points.miniscale })
    }

    return part
  },
}
