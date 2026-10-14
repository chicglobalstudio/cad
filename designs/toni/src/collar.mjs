import { crewneckCollar } from '@freesewing/library'
import { front } from './front.mjs'
import { back } from './back.mjs'

export const collar = {
  name: 'toni.collar',
  from: crewneckCollar,
  after: [front, back],
  hide: { from: true },
  draft: ({ part }) => part,
}
