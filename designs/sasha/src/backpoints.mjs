import { backPoints as nobleBackPoints } from '@freesewing/noble'

export const backPoints = {
  from: nobleBackPoints,
  name: 'sasha.backPoints',
  hide: { from: true },
  options: {},
  draft: ({ part }) => {
    return part
  },
}
