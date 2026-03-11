import { frontPoints as nobleFrontPoints } from '@freesewing/noble'

export const frontPoints = {
  from: nobleFrontPoints,
  name: 'sasha.frontPoints',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
