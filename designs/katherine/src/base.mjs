import {
  base as sarahBase,
  pctWaistlineSeatDiff,
  pctWaistlineToSeat,
  pctWaistlineToFloor,
} from '@freesewing/sarah'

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
    centerBackSeam: {
      bool: false,
      menu: false,
    },
    centerFrontSeam: {
      bool: false,
      menu: false,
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
  },
  draft: ({ part }) => {
    return part.hide()
  },
}
