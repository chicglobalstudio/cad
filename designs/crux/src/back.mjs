import { measurements } from '../../../packages/config/src/measurements.mjs'
import { basepoints } from './basepoints.mjs'

export const back = {
  name: 'crux.back',
  from: basepoints,
  draft: ({
    options,
    measurements,
    Path,
    points,
    paths,
    Snippet,
    snippets,
    sa,
    store,
    macro,
    part,
  }) => {
    points.mWaist = paths.waistSeamBack.shiftFractionAlong(0.5)
    const waistAngle = paths.waistSeamBack.angleAt(points.mWaist)
    // points.mHips = points.mWaist.shift(waistAngle + 90, measurements.waistToHips) //.addCircle(15)
    // points.wHipsLeft = points.mHips.shift(waistAngle + 180, measurements.hips / 8) //.addCircle(6)
    // points.wHipsRight = points.mHips.shift(waistAngle, measurements.hips / 8) //.addCircle(6)

    paths.seam = paths.waistSeamBack
      .join(paths.crotchSeamBack)
      .join(paths.gussetBack)
      .join(paths.insideSeamBack)
      .join(paths.legSeamBack)
      .join(paths.sideSeamBack)
      .close()
      .attr('class', 'fabric')

    paths.sideSeamBack.attr('class', 'canvas stroke-xl').unhide()

    snippets.gussetBack = new Snippet('notch', points.gussetBack)
    snippets.gussetBackLeg = new Snippet('notch', points.gussetBackLeg)

    macro('pd', { id: 'W1', d: 10, path: paths.curveLeftOfDart, force: true })
    macro('pd', { id: 'W2', d: 10, path: paths.curveRightOfDart, force: true })
    macro('pd', { id: 'c', d: 10, path: paths.crotchSeamBack, force: true })
    macro('pd', { id: 's', d: 10, path: paths.sideSeamBack, force: true })
    paths.waistSeamBack.unhide()
    // points.gridAnchor = points.pO.clone()

    // points.logo = points.pE.clone()
    // snippets.logo = new Snippet('logo', points.logo)
    // points.title = points.logo.shift(270, 80)
    // macro('title', {
    //   nr: 2,
    //   at: points.title,
    //   title: 'back',
    //   align: 'center',
    // })

    // const angle = points.p11.angle(points.p4)
    // const dist = points.p11.dist(points.p4)
    // macro('grainline', {
    //   from: points.pA.shift(angle, dist * 0.15),
    //   to: points.pA.shift(angle + 180, dist * 0.55),
    // })

    // store.cutlist.addCut({ cut: 2, from: 'fabric' })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }

    let tempP = paths.sideSeamBack.intersectsY(points.p3.y)[0]
    macro('hd', {
      id: 1,
      from: points.p2,
      to: points.p4,
      y: points.p2.y - sa - 25,
    })
    macro('hd', {
      id: 2,
      from: points.p10,
      to: points.p11,
      y: points.p10.y + sa + 15,
    })
    macro('vd', {
      id: 3,
      from: points.p3,
      to: points.p2,
      x: points.p3.x - sa - 15,
    })
    macro('vd', {
      id: 4,
      from: points.p4,
      to: points.p2,
      x: points.p2.x - sa - 15,
    })
    macro('vd', {
      id: 5,
      from: points.p10,
      to: points.p3,
      x: points.p3.x - sa - 15,
    })
    macro('ld', {
      id: 6,
      from: points.topOfVent,
      to: points.p11,
      d: sa + 15,
    })
    macro('ld', {
      id: 7,
      from: points.p2,
      to: points.p4,
      d: sa + 15,
    })
    macro('ld', {
      id: 8,
      from: points.p5,
      to: tempP,
    })
    macro('ld', {
      id: 9,
      from: points.p3,
      to: tempP,
    })
    macro('ld', {
      id: 10,
      from: points.p5,
      to: points.p2,
      d: +sa + 20,
    })
    macro('ld', {
      id: 11,
      from: points.p4,
      to: points.p11,
      d: -15,
    })
    macro('ld', {
      id: 12,
      from: tempP,
      to: points.p4,
      d: -sa - 20,
    })

    return part
  },
}
