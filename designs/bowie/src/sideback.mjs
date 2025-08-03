import { base } from '@freesewing/sarah'

export const sideBack = {
  from: base,
  name: 'bowie.sideBack',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part
  },
}
