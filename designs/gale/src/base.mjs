import { base as sarahBase } from '@freesewing/sarah'

export const base = {
  name: 'gale.base',
  from: sarahBase,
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
  draft: ({ part, store, options }) => {
    const length = store.get('sarah.length')
    const godetRadius = options.godetRadius * length
    store.set('gale.godetRadius', godetRadius)
    return part
  },
}
