import { cutReversible } from './shared.mjs'
import { profile } from './profile.mjs'

function draftAlanCrown({ Path, Point, macro, paths, points, sa, snippets, Snippet, store, part }) {
  const radius = store.get('crownRadius')

  points.center = new Point(0, 0)
  points.start = points.center.shift(0, radius)

  paths.seam = new Path()
    .move(points.start)
    .circleSegment(360, points.center)
    .close()
    .addClass('fabric')

  if (sa) paths.sa = paths.seam.offset(sa).addClass('fabric sa')

  // Notches divide the circumference in quarters
  points.notch0 = points.start
  for (const i of [1, 2, 3]) points[`notch${i}`] = paths.seam.shiftFractionAlong(i / 4)
  for (const i of [0, 1, 2, 3]) snippets[`notch${i}`] = new Snippet('notch', points[`notch${i}`])

  /*
   * Annotations
   */
  cutReversible(store, 1)

  // No grainline: the crown is a circle, it can be cut in any direction
  const titleScale = Math.min(1, radius / 75)
  points.title = points.center.shift(90, 6 * titleScale)
  macro('title', { at: points.title, nr: 1, title: 'crown', align: 'center', scale: titleScale })

  macro('hd', {
    id: 'diameter',
    from: points.notch2,
    to: points.notch0,
    y: radius + 15 + sa,
  })

  return part
}

export const crown = {
  name: 'alan.crown',
  after: profile,
  draft: draftAlanCrown,
}
