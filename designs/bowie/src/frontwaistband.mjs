import { base } from '@freesewing/sarah'

export const frontWaistband = {
  from: base,
  name: 'bowie.frontWaistband',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part
  },
}
