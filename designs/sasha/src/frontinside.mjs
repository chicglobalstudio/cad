import { pctBasedOn } from '@freesewing/core'
import { frontInside as nobleFrontInside } from '@freesewing/noble'

export const frontInside = {
  name: 'sasha.frontInside',
  from: nobleFrontInside,
  hide: { from: true },
  measurements: [
    'hips',
    'seat',
    'crossSeam',
    'crossSeamFront',
    'upperLeg',
    'waistToHips',
    'waistToSeat',
    'waistToKnee',
    'hpsToWaistFront',
  ],
  options: {
    lengthBonus: { pct: -10, min: -100, max: 100, ...pctBasedOn('waistToKnee'), menu: 'style' },
    skirtWidthBonus: { pct: 50, min: 0, max: 100, ...pctBasedOn('hips'), menu: 'style' },
    necklineDepth: { pct: 25, min: 10, max: 50, menu: 'style' },
    necklineWidth: { pct: 30, min: 10, max: 50, menu: 'style' },
    necklineBend: { pct: 30, min: 0, max: 150, menu: 'style' },
    collarFactor: 0, // ensures that the new neckline is lower than the old one (no intersections)
  },
  draft: ({
    log,
    units,
    utils,
    store,
    sa,
    Point,
    points,
    Path,
    paths,
    Snippet,
    snippets,
    options,
    measurements,
    macro,
    part,
  }) => {
    // Hide Noble paths
    for (const key of Object.keys(paths)) paths[key].hide()
    // for (const i in snippets) delete snippets[i] // keep the notches etc

    // adjust neckline first
    console.log('new depth', options.necklineDepth * measurements.hpsToWaistFront)
    //points.cfNeck = new Point(0, options.necklineDepth * measurements.hpsToWaistFront)
    points.neckBottom = new Point(
      0,
      options.necklineDepth * measurements.hpsToWaistFront
    ).addCircle(10, 'lining')
    console.log('a')
    points.neckShoulder = points.hps
      .shiftFractionTowards(points.shoulderDartInside, options.necklineWidth)
      .addCircle(10, 'lining')
    console.log(points.neckShoulder, points.shoulderDartInside, 20)
    points.neckCorner = utils
      .beamsIntersect(
        points.neckBottom,
        points.neckBottom.shift(0, 20),
        points.neckShoulder,
        points.neckShoulder
          .shiftTowards(points.shoulderDartInside, 20)
          .rotate(90, points.neckShoulder)
      )
      .addCircle(10, 'lining')

    points.neckBottomCp1 = points.neckBottom
      .shiftFractionTowards(points.neckCorner, options.necklineBend)
      .addCircle(10, 'lining')
    // NOTE: points.hps is equivalent of points.neck in teagan, keep name so path continues to work
    console.log('points.shoulderDartInside', points.shoulderDartInside)
    points.newhps = points.hps
      .shiftFractionTowards(points.shoulderDartInside, options.necklineWidth)
      .addCircle(10, 'lining')
    console.log('c')
    points.neckShoulderCp2 = points.neckShoulder
      .shiftFractionTowards(points.neckCorner, 0.2 + Math.min(options.necklineBend, 0.9))
      .addCircle(10, 'lining')
    paths.newNeckLine = new Path()
      .move(points.neckBottom)
      .curve(points.neckBottomCp1, points.neckShoulderCp2, points.neckShoulder)

    // insert the new neckline between shoulderDartInside and cfHem

    // take Noble paths, split into convenient pieces
    // NOTE: nobleFrontInside is drawn from cfHem to waistDartLeft to shoulder to cfNeck
    const halvesA = paths.insideSeam.split(points.waistDartLeft)
    const halvesB = halvesA[1].split(points.shoulderDartInside)
    // halvesA[0] is not used, this is the original hem (at waist height)

    const nobleCfPlus = halvesB[1] // center front line plus neckline plus shoulder seam
    const nobleRest = halvesB[0]

    const halvesC = nobleCfPlus.split(points.neckShoulder) // guaranteed to be before original neckline start

    console.log('halvesC', halvesC, 'newNeckLine', paths.newNeckLine)
    const newCfPlus = halvesC[0]
      .join(paths.newNeckLine.reverse())
      .join(new Path().move(points.cfHem))

    store.set('skirtLength', measurements.waistToKnee * (1 + options.lengthBonus))
    store.set('skirtWidth', measurements.hips * (1 + options.skirtWidthBonus))
    const angle =
      (360 *
        Math.asin(((measurements.hips / 4) * options.skirtWidthBonus) / store.get('skirtLength'))) /
      (2 * Math.PI)
    store.set('skirtDartAngle', angle)

    log.debug(
      `skirt dart angle calculated as ${angle} from ${units(measurements.hips)}, ${
        options.skirtWidthBonus
      } and ${units(store.get('skirtLength'))}`
    )

    // skirt portion consists of a rectangle and a 'godet' (but as one piece)
    points.cfSkirtHem = points.cfHem.shift(270, store.get('skirtLength'))
    points.godetStart = points.waistDartLeft.shift(270, store.get('skirtLength'))
    points.godetEnd = points.waistDartLeft.shift(
      270 + store.get('skirtDartAngle'),
      store.get('skirtLength')
    )

    // path runs counter-clockwise, starting at center front hemline
    paths.insideSeam = new Path()
      .move(points.cfSkirtHem)
      .move(points.godetStart)
      .curve(
        points.godetStart.shift(0, points.godetStart.dist(points.godetEnd) / 3),
        points.godetEnd.shift(
          store.get('skirtDartAngle'),
          points.godetEnd.dist(points.godetEnd) / 3
        ),
        points.godetEnd
      )
      .join(nobleRest)
      .join(newCfPlus)
      .close()

    // mark the waist line with notches
    macro('sprinkle', {
      snippet: 'notch',
      on: ['cfHem', 'waistDartLeft'],
    })

    macro('title', {
      at: points.titleAnchor,
      nr: 1,
      title: 'frontInside',
    })

    if (sa) {
      paths.sa = paths.insideSeam.offset(sa).line(points.cfNeck).attr('class', 'fabric sa')
      paths.sa = paths.sa.move(points.cfHem).line(paths.sa.start())
    }

    let extraOffset = 0
    if (options.dartPosition == 'shoulder') {
      macro('hd', {
        from: points.cfNeck,
        to: points.shoulderDartInside,
        y: points.hps.y - 25,
        id: 'hpsToDart',
      })
      macro('vd', {
        from: points.cfHem,
        to: points.shoulderDartInside,
        x: 0 - 30,
        id: 'hemToDart',
      })
      macro('vd', {
        from: points.cfHem,
        to: points.shoulderDartTip,
        x: 0 - 10,
        id: 'hemToDartTip',
      })
      macro('hd', {
        from: points.cfBust,
        to: points.shoulderDartTip,
        y: points.cfHem.y + sa + 25,
        id: 'middleToDartTip',
      })
    } else {
      extraOffset = 10
      macro('hd', {
        from: points.hps,
        to: points.shoulderCp1,
        y: points.hps.y - 35,
        id: 'hpsToShoulder',
      })
      macro('hd', {
        from: points.hps,
        to: points.armholeDartInsideCp2,
        y: points.hps.y - 25,
        id: 'hpsToDart',
      })
      macro('vd', {
        from: points.cfHem,
        to: points.armholeDartInsideCp2,
        x: 0 - 20,
        id: 'hemToDart',
      })
      macro('vd', {
        from: points.cfHem,
        to: points.shoulderCp1,
        x: 0 - 40,
        id: 'hemToShoulder',
      })
      macro('vd', {
        from: points.cfHem,
        to: points.armholeDartTipInside,
        x: 0 - 10,
        id: 'hemToDartTip',
      })
      macro('hd', {
        from: points.cfBust,
        to: points.armholeDartTipInside,
        y: points.cfHem.y + sa + 25,
        id: 'middleToDartTip',
      })
    }

    macro('vd', {
      from: points.cfHem,
      to: points.cfNeck,
      x: 0 - 20 - extraOffset,
      id: 'hemToNeck',
    })
    macro('vd', {
      from: points.cfHem,
      to: points.hps,
      x: 0 - 40 - extraOffset,
      id: 'hemToHps',
    })
    macro('hd', {
      from: points.cfHem,
      to: points.waistDartLeft,
      y: points.cfHem.y + sa + 15,
      id: 'middleToDart',
    })
    macro('hd', {
      from: points.cfNeck,
      to: points.hps,
      y: points.hps.y - sa - 15,
      id: 'middleToHps',
    })

    return part
  },
}
