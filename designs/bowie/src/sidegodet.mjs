import { godet } from './godet.mjs'

export const sideGodet = {
  from: godet,
  name: 'bowie.sideGodet',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part, points, options }) => {
    points.__macro_title_title_title.setText('sideGodet')
    points.__macro_title_title_nr.setText('6')
    return part
  },
}
