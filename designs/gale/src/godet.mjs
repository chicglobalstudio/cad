import { base as sarahBase } from '@freesewing/sarah'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'
import { godetPlugin } from '@freesewing/plugin-godet'

export const godet = {
  name: 'gale.godet',
  from: sarahBase,
  measurements: [],
  plugins: [pathUtilsPlugin, godetPlugin],
  options: {
    godetShape: {
      dflt: 'arc',
      list: ['arc', 'squared', 'triangle', 'kite'],
      menu: 'style',
    },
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
      max: 180,
      menu: 'style',
    },
    godetExtraLength: {
      pct: 50,
      min: 0,
      max: 200,
      toAbs: (val, { measurements }, mergeOptions) => {
        return (
          val *
          (mergeOptions.length * measurements.waistToFloor - measurements.waistToSeat) *
          mergeOptions.godetRadius
        )
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return (
          Math.round(
            (10000 * val) /
              ((mergeOptions.length * measurements.waistToFloor - measurements.waistToSeat) *
                margeOptions.godetRadius)
          ) / 10000
        )
      },
      menu: (settings, mergedOptions) => (mergedOptions.godetShape === 'kite' ? 'style' : false),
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
    store.set('gale.godetRadius', godetRadius)
    const godetSweep = options.godetSweep
    const hem = store.get('sarah.hem')
    points.godetCenter = points.cbBottom.shift(90, godetRadius)
    const godetLength = options.godetExtraLength ? options.godetExtraLength * godetRadius : 0

    console.log(
      macro('godet', {
        from: points.godetCenter,
        sweep: godetSweep,
        hem: hem,
        shape: options.godetShape,
        radius: godetRadius,
        extraLength: godetLength,
      })
    )
    // points.godetLeft = points.godetCenter.shift(-90 - godetSweep / 2, godetRadius)
    // points.godetRight = points.godetCenter.shift(-90 + godetSweep / 2, godetRadius)
    // points.godetLRM = points.godetLeft.shiftFractionTowards(points.godetRight, 0.5)
    //
    // switch (options.godetShape) {
    //   case 'arc':
    //     paths.godetBottom = new Path()
    //       .move(points.godetLeft)
    //       .circleSegment(godetSweep, points.godetCenter)
    //       .hide()
    //     break
    //   case 'squared':
    //     points.godetBottom = points.godetLRM.shift(-90, points.godetLRM.dist(points.godetRight))
    //     paths.godetBottom = new Path()
    //       .move(points.godetLeft)
    //       .line(points.godetBottom)
    //       .line(points.godetRight)
    //       .hide()
    //     break
    //   case 'triangle':
    //     paths.godetBottom = new Path().move(points.godetLeft).line(points.godetRight).hide()
    //     break
    //   case 'kite':
    //     const godetLength = options.godetExtraLength * godetRadius
    //     points.godetBottom = points.godetLRM.shift(-90, godetLength)
    //     paths.godetBottom = new Path()
    //       .move(points.godetLeft)
    //       .line(points.godetBottom)
    //       .line(points.godetRight)
    //       .hide()
    //     break
    // }
    //
    // paths.gright = new Path().move(points.godetRight).line(points.godetCenter).hide()
    // paths.gleft = new Path().move(points.godetCenter).line(points.godetLeft).hide()
    //
    // paths.godet = paths.gleft.join(paths.godetBottom).join(paths.gright).close()
    //
    // macro('ld', {
    //   from: points.godetCenter,
    //   to: points.godetLeft,
    //   d: options.paperlessOffset,
    // })
    //
    // if (complete) {
    //   macro('hd', {
    //     from: points.godetLeft,
    //     to: points.godetRight,
    //     y: points.godetLeft.y + options.paperlessOffset,
    //     force: true,
    //   })
    // }
    //
    // if (sa) {
    //   paths.sa = macro('sa', {
    //     paths: ['gleft', { p: paths.godetBottom, offset: hem }, 'gright'],
    //     mode: options.godetShape === 'arc' ? 'corner' : 'cut',
    //   })
    // }
    //
    // macro('grainline', {
    //   from: points.godetCenter,
    //   to: points.godetLRM,
    // })
    //
    points.gtitle = points.godetCenter.shift(-90, (godetRadius * 2) / 3)

    points.glogo = points.gtitle.shiftFractionTowards(points.godetCenter, 0.6)
    snippets.logo = new Snippet('logo', points.glogo).scale(0.5)

    macro('title', {
      at: points.gtitle,
      nr: 3,
      title: 'godet',
      align: 'center',
      scale: 0.8,
    })

    if (!paperless && complete) {
      points.miniscale = points.godetCenter.shift(0, options.paperlessOffset * 2)

      macro('miniscale', { at: points.miniscale })
    }

    return part
  },
}
