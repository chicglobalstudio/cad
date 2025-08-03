import { base } from '@freesewing/sarah'

export const sideFront = {
  from: base,
  name: 'bowie.sideFront',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part
  },
}
