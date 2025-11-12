import {
  base as sarahBase,
  pctWaistline,
  pctWaistlineSeatDiff,
  pctWaistlineToSeat,
  pctWaistlineToFloor,
} from '@freesewing/sarah'
import { cbqc, pctBasedOn } from '@freesewing/core'

export const base = {
  from: sarahBase,
  name: 'katherine.base',
  hide: { from: true },
  measurements: [],
  options: {
    backInsideDartLength: {
      pct: 68,
      min: 50,
      max: 75,
      ...pctWaistlineToSeat(),
      menu: false,
    },
    backOutsideDartLength: {
      pct: 63,
      min: 50,
      max: 75,
      ...pctWaistlineToSeat(),
      menu: false,
    },
    bindingWidth: {
      pct: 15,
      min: 5,
      max: 30,
      ...pctBasedOn('waistToUnderbust'),
      menu: 'style',
    },
    centerBackSeam: {
      bool: false,
      menu: false,
    },
    centerFrontSeam: {
      bool: false,
      menu: false,
    },
    corseletTopEase: {
      pct: 0,
      min: 0,
      max: 10,
      ...pctBasedOn('underbust'),
      menu: 'fit',
    },
    extraWaistEase: {
      pct: 0,
      min: -20,
      max: 0,
      ...pctWaistline(),
      menu: 'fit',
    },
    length: { pct: 95, min: 25, max: 100, ...pctWaistlineToFloor(), menu: 'style' },
    sideDrop: {
      pct: 0,
      min: 0,
      max: 95,
      toAbs: (val, { measurements }, mergeOptions) => {
        return val * (measurements.waistToSeat - measurements.waistToHips)
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return (
          Math.round((10000 * val) / (measurements.waistToSeat - measurements.waistToHips)) / 10000
        )
      },
      menu: 'style',
    },
    sideRise: {
      pct: 50,
      min: 20,
      max: 75,
      ...pctBasedOn('waistToUnderbust'),
      menu: 'style',
    },
    waistDrop: {
      pct: 0,
      min: 0,
      max: 100,
      menu: false,
    },
    waistRise: {
      pct: 6,
      min: 0,
      max: 10,
      ...pctWaistlineSeatDiff(),
      menu: false,
    },
    yokeBottomCurvature: {
      pct: cbqc * 100,
      min: 0,
      max: 100,
      menu: 'style',
    },
  },
  draft: ({ part }) => {
    return part.hide()
  },
}
