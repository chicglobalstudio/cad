import { godet } from './godet.mjs'

export const backGodet = {
  from: godet,
  name: 'bowie.backGodet',
  hide: { from: true },
  measurements: [],
  options: {},
  draft: ({ part, points, options }) => {
    points.__macro_title_title_nr.setText('5')
    points.__macro_title_title_title.setText('backGodet')
    return part
  },
}
