import { back as sarahBack } from '@freesewing/sarah'
import { base } from './base.mjs'

export const back = {
  from: sarahBack,
  name: 'gale.back',
  hide: { from: true },
  after: [base],
  draft: ({ options, part, store, points, Point, snippets, Snippet }) => {
    if (!options.cutBackOnFold) {
      const godetRadius = store.get('gale.godetRadius')

      points.godetNotch = points.cbBottom.shift(90, godetRadius)
      snippets.godetNotch = new Snippet('notch', points.godetNotch)
    }

    return part
  },
}
