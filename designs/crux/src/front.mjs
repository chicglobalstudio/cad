import { frontPocketPoints } from './frontpocketpoints.mjs'
import { createFrontPocketSeams } from './shared.mjs'

const J = (o) => JSON.parse(JSON.stringify(o))

export const front = {
  name: 'crux.front',
  from: frontPocketPoints,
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
    console.log({
      fp_paths: J(paths),
    })

    // if (complete) {
    paths.flyFold.unhide().attr('class', 'fabric dashed').setText('basteHere', 'text-xs center')
    // }
    const waistDown = store.get('waistDown')
    const waistToKnee = measurements.waistToKnee - waistDown
    const hemToKneeInside = paths.sideSeamFront.length() - waistToKnee //- waistDown
    console.log({
      l: paths.sideSeamFront.length(),
      wtk: waistToKnee,
      htki: hemToKneeInside,
    })

    // createFrontPocketSeams(part)

    // paths.sst = paths.sideSeamFront.clone().unhide().addClass('canvas stroke-xxl')

    if (
      options.articulatedKnee &&
      measurements.waistToKnee / (measurements.waistToFloor * store.get('legLength')) < 0.9
    ) {
      const sideSeamInverse = paths.sideSeamFront.reverse()
      const artKneeOffset = measurements.knee * options.articulatedKneeSize
      const artKneeDart = measurements.knee * options.articulatedKneeDartSize

      points.artKneeSideUp = sideSeamInverse.shiftAlong(
        measurements.waistToKnee - waistDown - artKneeOffset
      )
      points.artKneeSideUpDart = sideSeamInverse.shiftAlong(
        measurements.waistToKnee - waistDown - artKneeOffset + artKneeDart
      )
      points.artKneeSideDown = sideSeamInverse.shiftAlong(
        measurements.waistToKnee - waistDown + artKneeOffset
      )
      points.artKneeSideDownDart = sideSeamInverse.shiftAlong(
        measurements.waistToKnee - waistDown + artKneeOffset - artKneeDart
      )

      points.artKneeSideInUp = points.artKneeSideUp.shift(
        sideSeamInverse.angleAt(points.artKneeSideUp) - options.articulatedKneeAngle,
        artKneeOffset
      )
      points.artKneeSideUpDart = points.artKneeSideInUp.shiftTowards(
        points.artKneeSideUpDart,
        artKneeOffset
      )
      points.artKneeSideInDown = points.artKneeSideDown.shift(
        sideSeamInverse.angleAt(points.artKneeSideDown) - (180 - options.articulatedKneeAngle),
        artKneeOffset
      )
      points.artKneeSideDownDart = points.artKneeSideInDown.shiftTowards(
        points.artKneeSideDownDart,
        artKneeOffset
      )

      const insideSeamInverse = paths.insideSeamFront.reverse()

      // points.kneeSide = sideSeamInverse.shiftAlong(
      //   waistToKnee
      // ).addCircle(5)
      // points.kneeInside = insideSeamInverse.shiftAlong(
      //   hemToKneeInside
      // ).addCircle(5)
      points.artKneeInsideUp = insideSeamInverse.shiftAlong(hemToKneeInside + artKneeOffset)
      points.artKneeInsideUpDart = insideSeamInverse.shiftAlong(
        hemToKneeInside + artKneeOffset - artKneeDart
      )
      points.artKneeInsideDown = insideSeamInverse.shiftAlong(hemToKneeInside - artKneeOffset)
      points.artKneeInsideDownDart = insideSeamInverse.shiftAlong(
        hemToKneeInside - artKneeOffset + artKneeDart
      )

      points.artKneeInsideInUp = points.artKneeInsideUp.shift(
        insideSeamInverse.angleAt(points.artKneeInsideUp) + options.articulatedKneeAngle + 180,
        artKneeOffset
      )
      points.artKneeInsideUpDart = points.artKneeInsideInUp.shiftTowards(
        points.artKneeInsideUpDart,
        artKneeOffset
      )
      points.artKneeInsideInDown = points.artKneeInsideDown.shift(
        insideSeamInverse.angleAt(points.artKneeInsideDown) +
          (180 - options.articulatedKneeAngle) +
          180,
        artKneeOffset
      )
      points.artKneeInsideDownDart = points.artKneeInsideInDown.shiftTowards(
        points.artKneeInsideDownDart,
        artKneeOffset
      )

      paths.artSideSeamUp = paths.sideSeamFront.split(points.artKneeSideUp)[1].hide()
      paths.artSideSeamDown = paths.sideSeamFront.split(points.artKneeSideDown)[0].hide()
      paths.artInsideSeamUp = paths.insideSeamFront.split(points.artKneeInsideUp)[0].hide()
      paths.artInsideSeamDown = paths.insideSeamFront.split(points.artKneeInsideDown)[1].hide()

      macro('transform', {
        transform: 'translate',
        clone: false,
        x: 0,
        y: artKneeDart * 0.96 * 2,
        paths: ['artInsideSeamDown', 'artSideSeamDown', 'legSeamFront'],
        points: [
          'artKneeSideDown',
          'artKneeSideInDown',
          'artKneeSideDownDart',
          'artKneeInsideDown',
          'artKneeInsideInDown',
          'artKneeInsideDownDart',
          'hemIn',
          'hemSide',
        ],
      })

      paths.sideSeamFront = new Path()
        .move(points.hemSide)
        .join(paths.artSideSeamDown)
        .line(points.artKneeSideDownDart)
        .line(points.artKneeSideUpDart)
        .line(points.artKneeSideUp)
        .join(paths.artSideSeamUp)

      paths.insideSeamFront = new Path()
        .move(points.gussetFrontLeg)
        .join(paths.artInsideSeamUp)
        .line(points.artKneeInsideUpDart)
        .line(points.artKneeInsideDownDart)
        .line(points.artKneeInsideDown)
        .join(paths.artInsideSeamDown)

      paths.darts1 = new Path()
        .move(points.artKneeSideUp)
        .line(points.artKneeSideInUp)
        .line(points.artKneeSideUpDart)
        .addClass('dotted')
      paths.darts2 = new Path()
        .move(points.artKneeSideDown)
        .line(points.artKneeSideInDown)
        .line(points.artKneeSideDownDart)
        .addClass('dotted')
      paths.darts3 = new Path()
        .move(points.artKneeInsideUp)
        .line(points.artKneeInsideInUp)
        .line(points.artKneeInsideUpDart)
        .addClass('dotted')
      paths.darts4 = new Path()
        .move(points.artKneeInsideDown)
        .line(points.artKneeInsideInDown)
        .line(points.artKneeInsideDownDart)
        .addClass('dotted')
    }

    paths.sideSeamFrontFull = paths.sideSeamFront.clone().hide()

    if (options.frontPocketInside) {
      switch (options.frontPocketType) {
        case 'standard':
          const intersections = paths.frontPocketSeam.intersects(paths.frontPocketOpening)
          console.log({
            int: J(intersections),
          })
          for (let i = 0; i < intersections.length; i++) {
            points['fpIntersections' + i] = intersections[i].clone().addText(i.toFixed(0))
          }

          let splits = paths.frontPocketOpening.split(intersections[0])
          splits = splits[1].split(intersections[2])
          console.log({
            splits: J(splits),
          })

          // const colors = [
          //   'note',
          //   'lining',
          //   'canvas',
          //   'mark',
          //   'various',
          //   'contrast',
          //   'interfacing',
          //   'canvas',
          //   'mark',
          // ]
          // if (splits.length > 0) {
          //   for (let i = 0; i < splits.length; i++) {
          //     paths['segment1_' + i] = splits[i]
          //       .clone()
          //       .addClass('stroke-lg ' + colors[i])
          //       .unhide()
          //       .addText('segment'+i,'stroke-lg text-xl center bold ' + colors[i])
          //   }
          // }

          paths.fpPocketOpeing = splits[0].unhide().addClass('contrast stroke-xl')
          break

        default:
          break
      }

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
        paths.pocketOpeningFront = paths.frontPocketOpening.clone().unhide().attr('class', 'fabric')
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
        // .join(paths.frontPocketSeam)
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
        points.markerKneeSide = paths.sideSeamFrontFull
          .reverse()
          .shiftAlong(
            measurements.waistToKnee -
              waistDown +
              (options.articulatedKnee
                ? measurements.knee * options.articulatedKneeDartSize * 0.96
                : 0)
          )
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
        macro('pd', { d: 10, id: 'kneeLine', path: paths.kneeLine, force: true })
      }

      // if (paths.frontPocketSeam !== undefined) paths.frontPocketSeamMarker = paths.frontPocketSeam.clone().unhide().addClass('lining')
      // if (paths.frontPocketSeam !== undefined)
      // paths.frontPocketSeamMarker.unhide().addClass('lining')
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
