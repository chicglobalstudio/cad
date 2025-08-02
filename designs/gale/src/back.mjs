import { back as sarahBack } from '@freesewing/sarah'
import { godet } from './godet.mjs'

export const back = {
  from: sarahBack,
  after: [godet],
  name: 'gale.back',
  hide: { from: true },
  options: {},
  draft: ({ options, part, store, points, Point, snippets, Snippet }) => {
    if (!options.cutBackOnFold) {
      const godetRadius = store.get('gale.godetRadius')

      points.godetNotch = points.cbBottom.shift(90, godetRadius)
      snippets.godetNotch = new Snippet('notch', points.godetNotch)
    }

    return part
  },
}
