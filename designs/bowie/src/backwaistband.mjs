import { base, pctWaistlineToSeat } from './base.mjs'

export const backWaistband = {
  from: base,
  name: 'bowie.backWaistband',
  hide: { from: true },
  measurements: [],
  options: {
    waistbandWidth: {
      pct: 73,
      min: 60,
      max: 80,
      ...pctWaistlineToSeat(),
      menu: 'style',
    },
  },
  draft: ({ part }) => {
    return part
  },
}
