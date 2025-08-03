import { base } from './base.mjs'

export const front = {
  from: base,
  name: 'bowie.front',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part }) => {
    return part
  },
}
