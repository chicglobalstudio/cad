import { basepoints } from './basepoints.mjs'
import { createPocketSeams } from './shared.mjs'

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

    createPocketSeams(part)

    paths.sideSeamFrontFull = paths.sideSeamFront.clone()

    if (options.frontPocketInside) {
      if (points.pocketFrontOpeningSeam !== undefined) {
        paths.waistSeamFront = paths.waistSeamFront.split(points.pocketTopLeft)[1]
        paths.sideSeamFront = paths.sideSeamFront.split(points.pocketFrontOpeningSeam)[0]
        paths.seam = new Path()
          .move(points.waistSeamFrontStart)
          .join(paths.waistSeamFront)
          .join(paths.fly)
          .join(paths.crotchSeamFront)
          .join(paths.gussetFront)
          .join(paths.insideSeamFront)
          .join(paths.legSeamFront)
          .join(paths.sideSeamFront)
          .join(paths.pocketOpeningSeam)
          .close()
          .attr('class', 'fabric')
      } else {
        paths.seam = new Path()
          .move(points.waistSeamFrontStart)
          .join(paths.waistSeamFront)
          .join(paths.fly)
          .join(paths.crotchSeamFront)
          .join(paths.gussetFront)
          .join(paths.insideSeamFront)
          .join(paths.legSeamFront)
          .join(paths.sideSeamFront)
          // .join(paths.pocketOpeningSeam)
          .close()
          .attr('class', 'fabric')

        // paths.pocketOpening.unhide().attr('class', 'fabric')
        paths.pocketOpeningFront = paths.pocketOpening.clone().unhide().attr('class', 'fabric')
      }

      // paths.waistSeamFront = paths.waistSeamFront.split(points.pocketTopLeft)[1]
      // paths.sideSeamFront = paths.sideSeamFront.split(points.pocketFrontOpeningSeam)[0]

      // console.log({
      //   waistSeamFront: paths.waistSeamFront,
      //   fly: paths.fly,
      //   crotchSeamFront: paths.crotchSeamFront,
      //   gussetFront: paths.gussetFront,
      //   insideSeamFront: paths.insideSeamFront,
      //   legSeamFront: paths.legSeamFront,
      //   sideSeamFront: paths.sideSeamFront,
      //   pocketOpening: paths.pocketOpening,
      //   pocketOpeningSeam: paths.pocketOpeningSeam,
      // })

      // .hide()
    } else {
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
    }

    snippets.n5 = new Snippet('notch', points.pZ)

    snippets.gussetFront = new Snippet('notch', points.gussetFront)
    snippets.gussetFrontLeg = new Snippet('notch', points.gussetFrontLeg)

    // macro('pd', { d: 10, id: 'w', path: paths.waistSeamFront, force: true })
    // macro('pd', { d: 10, id: 's', path: paths.sideSeamFront, force: true })
    // paths.waistSeamFront.unhide()

    // console.log({
    //   inseam: measurements.inseam,
    //   isp: paths.insideSeamFrontTemp.length(),
    //   wtf: measurements.waistToFloor - store.get('waistDown'),
    //   ssp: paths.sideSeamFront.length(),
    // })

    if (complete) {
      // paths.insideSeamFrontTemp.unhide()

      const waistDown = store.get('waistDown')
      const frontPath = paths.flyFold.join(paths.crotchSeamFront)

      points.indicatorWaistbandSide = paths.waistSeamFront.shiftFractionAlong(0.2)
      points.indicatorWaistbandInside = paths.waistSeamFront.shiftFractionAlong(0.8)

      // console.log({
      //   b1: measurements.waistToHips / waistDown,
      //   b2: measurements.waistToHips,
      //   b3: waistDown,
      // })

      if (measurements.waistToHips / waistDown > 1.1) {
        points.indicatorHipsSide = points.indicatorWaistbandSide.shift(
          paths.waistSeamFront.angleAt(points.indicatorWaistbandSide) + 90,
          measurements.waistToHips - waistDown
        )
        points.indicatorHipsInside = points.indicatorWaistbandInside.shift(
          paths.waistSeamFront.angleAt(points.indicatorWaistbandInside) + 90,
          measurements.waistToHips - waistDown
        )
        points.markerHipsSide = paths.sideSeamFrontFull.intersectsBeam(
          points.indicatorHipsInside,
          points.indicatorHipsSide
        )[0]
        points.markerHipsInside = frontPath.intersectsBeam(
          points.indicatorHipsInside,
          points.indicatorHipsSide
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
      }
      points.indicatorSeatSide = points.indicatorWaistbandSide.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandSide) + 90,
        measurements.waistToSeat - waistDown
      )
      points.indicatorSeatInside = points.indicatorWaistbandInside.shift(
        paths.waistSeamFront.angleAt(points.indicatorWaistbandInside) + 90,
        measurements.waistToSeat - waistDown
      )
      points.markerSeatSide = paths.sideSeamFront.intersectsBeam(
        points.indicatorSeatInside,
        points.indicatorSeatSide
      )[0]
      points.markerSeatInside = frontPath.intersectsBeam(
        points.indicatorSeatInside,
        points.indicatorSeatSide
      )[0]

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

      // console.log({
      //   a1: measurements.waistToKnee / (measurements.waistToFloor * store.get('legLength')),
      //   a2: measurements.waistToKnee,
      //   a3: measurements.waistToFloor,
      //   a4: store.get('legLength'),
      //   a5: measurements.waistToFloor * store.get('legLength'),
      // })
      if (measurements.waistToKnee / (measurements.waistToFloor * store.get('legLength')) < 0.97) {
        points.markerKneeSide = paths.sideSeamFront
          .reverse()
          .shiftAlong(measurements.waistToKnee - waistDown)
        points.indicatorKneeInside = points.markerKneeSide.shift(
          points.hemSide.angle(points.hemIn),
          2000
        )
        points.markerKneeInside = paths.insideSeamFront.intersectsBeam(
          points.indicatorKneeInside,
          points.markerKneeSide
        )[0]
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
      }

      // if (paths.pocketSeam !== undefined) paths.pocketSeamMarker = paths.pocketSeam.clone().unhide().addClass('lining')
      if (paths.pocketSeam !== undefined) paths.pocketSeamMarker.unhide().addClass('lining')
      // if (paths.pocketOpening !== undefined) paths.pocketOpeningMarker = paths.pocketOpening.clone().unhide().addClass('lining')
    }
    points.gridAnchor = points.pO.clone()

    store.cutlist.addCut({ cut: 2, from: 'fabric' })

    points.logo = points.pE.clone()
    snippets.logo = new Snippet('logo', points.logo)
    points.title = points.logo.shift(270, 80)
    macro('title', {
      nr: 1,
      at: points.title,
      title: 'front',
      align: 'center',
    })

    macro('grainline', {
      from: points.pocketBL.shiftFractionTowards(points.pocketTL, -1),
      to: points.pocketBL.shiftFractionTowards(points.pocketTL, 0.4),
    })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }

    return part
  },
}
