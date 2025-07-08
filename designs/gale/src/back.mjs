import { back as sarahBack } from '@freesewing/sarah'
import { godet } from './godet.mjs'

export const back = {
  from: sarahBack,
  after: [godet],
  name: 'gale.back',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
