import { basepoints } from './basepoints.mjs'

export const front = {
  name: 'crux.front',
  from: basepoints,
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
    // if (complete) {
    paths.flyFold.unhide().attr('class', 'fabric dashed').setText('basteHere', 'text-xs center')
    // }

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

    snippets.n5 = new Snippet('notch', points.pZ)

    snippets.gussetFront = new Snippet('notch', points.gussetFront)
    snippets.gussetFrontLeg = new Snippet('notch', points.gussetFrontLeg)

    macro('pd', { d: 10, id: 'w', path: paths.waistSeamFront, force: true })
    macro('pd', { d: 10, id: 's', path: paths.sideSeamFront, force: true })
    paths.waistSeamFront.unhide()

    console.log({
      inseam: measurements.inseam,
      isp: paths.insideSeamFrontTemp.length(),
      wtf: measurements.waistToFloor - store.get('waistDown'),
      ssp: paths.sideSeamFront.length(),
    })

    // points.gridAnchor = points.pO.clone()

    // store.cutlist.addCut({ cut: 2, from: 'fabric' })

    // points.logo = points.pE.clone()
    // snippets.logo = new Snippet('logo', points.logo)
    // points.title = points.logo.shift(270, 80)
    // macro('title', {
    //   nr: 1,
    //   at: points.title,
    //   title: 'front',
    //   align: 'center',
    // })

    // points.scaleboxAnchor = points.pD.shift(270, 60)
    // macro('scalebox', { at: points.scaleboxAnchor })

    // macro('grainline', {
    //   from: points.pocketBL.shiftFractionTowards(points.pocketTL, -0.9),
    //   to: points.pocketTL,
    // })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }

    return part
  },
}
