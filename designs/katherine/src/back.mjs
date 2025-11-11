import { back as sarahBack } from '@freesewing/sarah'
import { base } from './base.mjs'

export const back = {
  from: sarahBack,
  name: 'katherine.back',
  hide: { from: true },
  after: [base],
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part.hide()
  },
}
