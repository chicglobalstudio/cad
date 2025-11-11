import { base as sarahBase } from '@freesewing/sarah'

export const base = {
  from: sarahBase,
  name: 'katherine.base',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part.hide()
  },
}
