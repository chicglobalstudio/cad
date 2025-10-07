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

    if (complete) {
      const waistDown = store.get('waistDown')

      points.indicatorWaistbandSide = paths.waistSeamFront.shiftFractionAlong(0.2)
      points.indicatorWaistbandInside = paths.waistSeamFront.shiftFractionAlong(0.8)
      points.indicatorHipsSide = points.indicatorWaistbandSide.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandSide) + 90,
        measurements.waistToHips - waistDown
      )
      points.indicatorHipsInside = points.indicatorWaistbandInside.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandInside) + 90,
        measurements.waistToHips - waistDown
      )
      points.indicatorSeatSide = points.indicatorWaistbandSide.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandSide) + 90,
        measurements.waistToSeat - waistDown
      )
      points.indicatorSeatInside = points.indicatorWaistbandInside.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandInside) + 90,
        measurements.waistToSeat - waistDown
      )
      points.indicatorKneeSide = points.indicatorWaistbandSide.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandSide) + 90,
        measurements.waistToKnee - waistDown
      )
      points.indicatorKneeInside = points.indicatorWaistbandInside.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandInside) + 90,
        measurements.waistToKnee - waistDown
      )

      const frontPath = paths.flyFold.join(paths.crotchSeamFront)

      points.markerHipsSide = paths.sideSeamFront.intersectsBeam(
        points.indicatorHipsInside,
        points.indicatorHipsSide
      )[0]
      points.markerSeatSide = paths.sideSeamFront.intersectsBeam(
        points.indicatorSeatInside,
        points.indicatorSeatSide
      )[0]
      points.markerKneeSide = paths.sideSeamFront.intersectsBeam(
        points.indicatorKneeInside,
        points.indicatorKneeSide
      )[0]
      points.markerHipsInside = frontPath.intersectsBeam(
        points.indicatorHipsInside,
        points.indicatorHipsSide
      )[0]
      points.markerSeatInside = frontPath.intersectsBeam(
        points.indicatorSeatInside,
        points.indicatorSeatSide
      )[0]
      points.markerKneeInside = paths.insideSeamFront.intersectsBeam(
        points.indicatorKneeInside,
        points.indicatorKneeSide
      )[0]

      paths.hipsLine = new Path()
        .move(points.markerHipsInside)
        .line(points.markerHipsSide)
        .attr('class', 'contrast help')
      macro('banner', {
        id: 'hipsLine',
        classes: 'center contrast help',
        path: paths.hipsLine,
        text: 'hipsLine',
      })
      macro('pd', { d: 10, id: 'hipsLine', path: paths.hipsLine, force: true })
      paths.seatLine = new Path()
        .move(points.markerSeatInside)
        .line(points.markerSeatSide)
        .attr('class', 'contrast help')
      macro('banner', {
        id: 'seatLine',
        classes: 'center contrast help',
        path: paths.seatLine,
        text: 'seatLine',
      })
      macro('pd', { d: 10, id: 'seatLine', path: paths.seatLine, force: true })
      paths.kneeLine = new Path()
        .move(points.markerKneeInside)
        .line(points.markerKneeSide)
        .attr('class', 'contrast help')
      macro('banner', {
        id: 'kneeLine',
        classes: 'center contrast help',
        path: paths.kneeLine,
        text: 'kneeLine',
      })
      macro('pd', { d: 10, id: 'kneeLine', path: paths.kneeLine, force: true })
    }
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
