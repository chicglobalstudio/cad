import { front as sarahFront } from '@freesewing/sarah'
import { base } from './base.mjs'

export const front = {
  from: sarahFront,
  name: 'gale.front',
  hide: { from: true },
  after: [base],
  draft: ({ options, part, store, points, snippets, Snippet }) => {
    if (options.centerFrontSeam) {
      const godetRadius = store.get('library.godet.radius')

      points.godetNotch = points.cfBottom.shift(90, godetRadius)
      snippets.godetNotch = new Snippet('notch', points.godetNotch)
    }

    return part
  },
}
