import { frontOutside as nobleFrontOutside } from '@freesewing/noble'

export const frontOutside = {
  from: nobleFrontOutside,
  name: 'sasha.frontOutside',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
