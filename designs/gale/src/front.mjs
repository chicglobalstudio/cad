import { front as sarahFront } from '@freesewing/sarah'

export const front = {
  from: sarahFront,
  name: 'gale.front',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part
  },
}
