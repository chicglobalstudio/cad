import { front as sarahFront } from '@freesewing/sarah'
import { godet } from './godet.mjs'

export const front = {
  from: sarahFront,
  name: 'gale.front',
  hide: { from: true },
  after: [godet],
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part
  },
}
