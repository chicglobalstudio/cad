import { crewneckCollar } from '@freesewing/library'
import { front } from './front.mjs'
import { back } from './back.mjs'

export const collar = {
  name: 'teagan.collar',
  after: [front, back],
  from: crewneckCollar,
  hide: { from: true },
  draft: ({ part }) => part,
}
