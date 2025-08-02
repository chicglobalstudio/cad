import { front as sarahFront } from '@freesewing/sarah'
import { godet } from './godet.mjs'

export const front = {
  from: sarahFront,
  name: 'gale.front',
  hide: { from: true },
  after: [godet],
  measurements: [],
  options: {},
  draft: ({ options, part, store, points, Point, snippets, Snippet }) => {
    if (!options.cutFrontOnFold) {
      const godetRadius = store.get('gale.godetRadius')

      points.godetNotch = points.cfBottom.shift(90, godetRadius)
      snippets.godetNotch = new Snippet('notch', points.godetNotch)
    }

    return part
  },
}
