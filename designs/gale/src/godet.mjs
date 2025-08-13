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
