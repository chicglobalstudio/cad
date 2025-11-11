import { front as sarahFront } from '@freesewing/sarah'
import { base } from './base.mjs'

export const front = {
  from: sarahFront,
  name: 'katherine.front',
  hide: { from: true },
  after: [base],
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part.hide()
  },
}
