import { pctBasedOn } from '@freesewing/core'
import { basepoints } from './basepoints.mjs'

export const front = {
  name: 'crux.front',
  from: basepoints,
  options: {
    pctZtoR: 0.35,
    pctRtoZin: 0.75,
    pctRtoZup: 0.25,
    pctRtoKin: 0.75,
    pctRtoKdown: 0.25,
    pctKtoRout: 0.15,
    pctKtoRup: 0.25,
    pctKtoH: 0.7,
    flyWidth: { pct: 0.38, min: 0.2, max: 0.6, ...pctBasedOn('waist'), menu: 'style' },
  },
  draft: ({
    options,
    Path,
    points,
    paths,
    Snippet,
    snippets,
    sa,
    store,
    measurements,
    complete,
    macro,
    part,
  }) => {
    if (complete) {
      paths.flyFold.unhide().attr('class', 'fabric dashed').setText('basteHere', 'text-xs center')
    }

    paths.seam = paths.waistSeamFront
      .join(paths.fly)
      .join(paths.crotchSeamFront)
      .join(paths.gussetFront)
      .join(paths.insideSeamFront)
      .join(paths.legSeamFront)
      .join(paths.sideSeamFront)
      // .join(paths.pocketSeam)
      .close()
      .attr('class', 'fabric')
    // .hide()

    snippets.n1 = new Snippet('notch', points.pK)
    snippets.n2 = new Snippet('notch', points.pJ)
    snippets.n3 = new Snippet('notch', points.pocketWaist)
    snippets.n4 = new Snippet('notch', points.pocketSide)
    snippets.n5 = new Snippet('notch', points.pZ)

    points.gridAnchor = points.pO.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.logo = points.pE.clone()
    snippets.logo = new Snippet('logo', points.logo)
    points.title = points.logo.shift(270, 80)
    macro('title', {
      nr: 1,
      at: points.title,
      title: 'Front',
      align: 'center',
    })

    points.scaleboxAnchor = points.pD.shift(270, 60)
    macro('scalebox', { at: points.scaleboxAnchor })

    macro('grainline', {
      from: points.pocketBL.shiftFractionTowards(points.pocketTL, -0.9),
      to: points.pocketTL,
    })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }

    return part
  },
}
