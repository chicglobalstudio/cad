import { base as sarahBase } from '@freesewing/sarah'

export function pctWaistline() {
  return {
    toAbs: (val, { measurements }, mergeOptions) => {
      return (
        val *
        (measurements.waist + mergeOptions.waistDrop * (measurements.hips - measurements.waist))
      )
    },
    fromAbs: (val, { measurements }, mergeOptions) => {
      return (
        Math.round(10000 * val) /
        (measurements.waist + mergeOptions.waistDrop * (measurements.hips - measurements.waist)) /
        10000
      )
    },
  }
}

export function pctWaistlineSeatDiff() {
  return {
    toAbs: (val, { measurements }, mergeOptions) => {
      return (
        val *
        (measurements.waist +
          mergeOptions.waistDrop * (measurements.hips - measurements.waist) -
          measurements.seat)
      )
    },
    fromAbs: (val, { measurements }, mergeOptions) => {
      return (
        Math.round(10000 * val) /
        (measurements.waist +
          mergeOptions.waistDrop * (measurements.hips - measurements.waist) -
          measurements.seat) /
        10000
      )
    },
  }
}

export function pctWaistlineToSeat() {
  return {
    toAbs: (val, { measurements }, mergeOptions) => {
      return val * (measurements.waistToSeat - mergeOptions.waistDrop * measurements.waistToHips)
    },
    fromAbs: (val, { measurements }, mergeOptions) => {
      return (
        Math.round(10000 * val) /
        (measurements.waistToSeat - mergeOptions.waistDrop * measurements.waistToHips) /
        10000
      )
    },
  }
}

export const base = {
  from: sarahBase,
  name: 'bowie.base',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
