import { backOutside as nobleBackOutside } from '@freesewing/noble'

export const backOutside = {
  from: nobleBackOutside,
  name: 'sasha.backOutside',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
