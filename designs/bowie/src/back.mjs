import { base } from './base.mjs'

export const back = {
  from: base,
  name: 'bowie.back',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
