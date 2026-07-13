import { base as sarahBase } from '@freesewing/sarah'

export const base = {
  name: 'gale.base',
  from: sarahBase,
  options: {
    length: {
      ...sarahBase.options.length,
      pct: 90,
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
                mergeOptions.godetRadius)
          ) / 10000
        )
      },
      menu: (settings, mergedOptions) => (mergedOptions.godetShape === 'kite' ? 'style' : false),
    },
    godetRadius: {
      pct: 50,
      min: 0,
      max: 100,
      toAbs: (val, { measurements }, mergeOptions) => {
        return (
          val *
          (mergeOptions.length *
            (measurements.waistToFloor - mergeOptions.waistDrop * measurements.waistToHips))
        )
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return (
          Math.round(
            (10000 * val) /
              (mergeOptions.length *
                (measurements.waistToFloor - mergeOptions.waistDrop * measurements.waistToHips))
          ) / 10000
        )
      },
      menu: 'style',
    },
    centerBackSeam: {
      bool: true,
      menu: 'style',
    },
  },
  draft: ({ absoluteOptions, part, store, options, points }) => {
    console.log(absoluteOptions.godetRadius)
    store.set('library.godet.from', points.cbBottom.shift(90, absoluteOptions.godetRadius))
    store.set('library.godet.radius', absoluteOptions.godetRadius)
    store.set('library.godet.hem', store.get('sarah.hem'))
    store.set('library.godet.title', { nr: 3, scale: 0.8 })
    return part
  },
}
