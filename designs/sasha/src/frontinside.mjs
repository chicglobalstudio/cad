import { frontInside as nobleFrontInside } from '@freesewing/noble'

export const frontInside = {
  from: nobleFrontInside,
  name: 'sasha.frontInside',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
