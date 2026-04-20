import { backInside as nobleBackInside } from '@freesewing/noble'

export const backInside = {
  from: nobleBackInside,
  name: 'sasha.backInside',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
