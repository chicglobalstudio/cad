import { godet } from './godet.mjs'

export const frontGodet = {
  from: godet,
  name: 'bowie.frontGodet',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part, points, paths }) => {
    points.__macro_title_title_nr.setText('7')
    points.__macro_title_title_title.setText('frontGodet')
    return part
  },
}
