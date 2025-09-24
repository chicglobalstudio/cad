import { frontOutside as nobleFrontOutside } from '@freesewing/noble'
import { frontInside as sashaFrontInside } from '@freesewing/sasha'

/* // method to cut a (closed) path in two pieces using a second path (rest of the path is discarded)
const chopPath = (pathToCut, pathThatCuts) => {
	let intersections = pathToCut.intersects(pathThatCuts)
	
	if (~intersections) {// no intersections found
		return pathToCut
	} else if ( length(intersections) ~= 2 ) {
		log.error("could not chop path; more than two intersections found")
	} else {
		 */

export const frontOutside = {
  name: 'sasha.frontOutside',
  from: nobleFrontOutside,
  after: sashaFrontInside,
  hide: { from: true },
  measurements: ['waistToHips', 'shoulderToWrist', 'hpsToWaistBack'],
  options: {
    withPocket: { bool: true, menu: 'style' },
    pocketCurve: {
      pct: 54,
      min: 0,
      max: 100,
      menu: (settings, mergedOptions) => (mergedOptions?.withPocket ? 'style' : false),
    }, //54% just looks good to me
    pocketOpeningHeight: {
      pct: 65,
      min: 0,
      max: 150,
      menu: (settings, mergedOptions) => (mergedOptions?.withPocket ? 'style' : false),
    }, // default is rather arbitrary
  },
  draft: ({
    store,
    sa,
    points,
    Path,
    paths,
    Snippet,
    snippets,
    options,
    macro,
    measurements,
    utils,
    log,
    part,
  }) => {
    // Hide Noble paths
    for (const key of Object.keys(paths)) paths[key].hide()
    // for (const i in snippets) delete snippets[i] // keep the notches etc

    // take Noble paths, split into convenient pieces
    // NOTE: nobleFrontOutside is drawn from waistDartLeft to sideHem to armhole (etc),
    //  the armhole being on the right (so counterclockwise)
    const halvesA = paths.seam.split(points.sideHem)

    // TODO: add option to either rotate or ignore the excess
    // TODO: if ignoring, adjust back outside to match (how?)

    // rotate until the bottom edge is horizontal NOTE: this rotates the points as well!
    const nobleRest = halvesA[1].rotate(
      180 - points.sideHem.angle(points.waistDartRight),
      points.waistDartRight
    )

    // get the rotated points from the rotated path
    points.sideHem = nobleRest.start() //.addCircle(10,'lining')
    points.waistDartRight = nobleRest.end() //.addCircle(10,'note')
    // TODO: rotate the notch as well (why doesn't this work?)
    points.snippet
      .rotate(180 - points.sideHem.angle(points.waistDartRight), points.waistDartRight)
      .addCircle(10, 'lining')

    // skirt portion consists of a rectangle and a 'godet' (but as one piece)
    points.sideSkirtHem = points.sideHem.shift(270, store.get('skirtLength'))
    points.godetStart = points.waistDartRight.shift(270, store.get('skirtLength'))
    points.godetEnd = points.waistDartRight.shift(
      270 - store.get('skirtDartAngle'),
      store.get('skirtLength')
    )

    // start drawing the path at bottom left, which is the 'end' of the godet
    //  move from there to side seam, so counter-clockwise
    paths.seam = new Path()
      .move(points.godetEnd)
      .curve(
        points.godetEnd.shift(
          -store.get('skirtDartAngle'),
          points.godetEnd.dist(points.godetStart) / 3
        ),
        points.godetStart.shift(180, points.godetStart.dist(points.godetEnd) / 3),
        points.godetStart
      )
      .move(points.sideSkirtHem)
      .join(nobleRest)
      .close()
      .addClass('fabric')

    if (options.withPocket) {
      // define the pocket opening

      // base position is wrist height, approximated by assuming shoulder and hps are same height
      // pocketOpening (as a path) runs from princess seam to side seam, optionally curving down
      const waistToWrist = measurements.shoulderToWrist - measurements.hpsToWaistBack
      const pocketHeight = options.pocketOpeningHeight * measurements.waistToHips
      points.pocketStart = utils.beamsIntersect(
        points.waistDartRight,
        points.godetEnd,
        points.sideHemInitial.shift(0, 1).shift(270, waistToWrist - pocketHeight),
        points.sideHemInitial.shift(180, 1).shift(270, waistToWrist - pocketHeight)
      )

      points.pocketEnd = utils.beamsIntersect(
        points.sideHem,
        points.sideSkirtHem,
        points.sideHemInitial.shift(0, 1).shift(270, waistToWrist),
        points.sideHemInitial.shift(180, 1).shift(270, waistToWrist)
      )

      const pocketWidth = -points.pocketStart.dx(points.pocketEnd)
      const pocketOpeningHeight = points.pocketStart.dy(points.pocketEnd)
      store.set('pocketWidth', pocketWidth)
      store.set('pocketOpeningHeight', pocketOpeningHeight)

      points.cpPocket = points.pocketEnd.shift(0, options.pocketCurve * pocketWidth)

      paths.pocketOpening = new Path()
        .move(points.pocketStart)
        ._curve(points.cpPocket, points.pocketEnd)

      // pocket uses paths.pocketOpening to scale the pocket width
      // frontOutsideAbove uses paths.pocketOpening to split into above and below
    }

    // mark the waist line with notches
    macro('sprinkle', {
      snippet: 'notch',
      on: ['sideHem', 'waistDartRight'],
    })

    // cutlist
    store.cutlist.setCut({ cut: 2, from: 'fabric', onFold: false })

    // grainline
    macro('grainline', {
      from: points.armhole.shift(0, 20),
      to: points.sideSkirtHem.shift(0, 20),
    })

    // title
    macro('title', {
      at: points.titleAnchor,
      nr: 2,
      title: 'frontOutside',
    })

    if (sa) paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')

    const pLeft = paths.princessSeam.edge('left')
    macro('hd', {
      from: points.waistDartRight,
      to: points.armholeOutsidePitchCp1,
      y: points.sideHemInitial.y + sa + 35,
      id: 'dartToArmhole',
    })
    macro('hd', {
      from: points.waistDartRight,
      to: points.sideHemInitial,
      y: points.sideHemInitial.y + sa + 25,
      id: 'dartToSide',
    })
    macro('hd', {
      from: pLeft,
      to: points.sideHemInitial,
      y: points.sideHemInitial.y + sa + 15,
      id: 'leftToSide',
    })

    macro('vd', {
      from: points.armholeOutsidePitchCp1,
      to: points.sideHemInitial,
      x: points.sideHemInitial.x + sa + 15,
      id: 'hemToArmhole',
    })
    macro('vd', {
      from: points.waistDartRight,
      to: pLeft,
      x: pLeft.x - sa - 15,
      id: 'hemToLeft',
    })

    if (options.dartPosition == 'shoulder') {
      macro('hd', {
        from: points.shoulderDartOutside,
        to: points.shoulder,
        y: points.shoulderDartOutside.y - sa - 15,
        id: 'dartToShoulder',
      })
      macro('hd', {
        from: points.snippet,
        to: points.shoulder,
        y: points.shoulderDartOutside.y - sa - 25,
        id: 'dartPointToShoulder',
      })
      macro('hd', {
        from: pLeft,
        to: points.shoulder,
        y: points.shoulderDartOutside.y - sa - 35,
        id: 'leftToShoulder',
      })
      macro('hd', {
        from: points.waistDartRight,
        to: points.shoulder,
        y: points.sideHemInitial.y + sa + 45,
        id: 'hemDartToShoulder',
      })
      macro('vd', {
        from: points.shoulder,
        to: points.sideHemInitial,
        x: points.shoulder.x,
        id: 'hemToShoulder',
      })
      macro('vd', {
        from: points.shoulderDartOutside,
        to: points.sideHemInitial,
        x: points.shoulderDartOutside.x,
        id: 'sideHemToShoulderDart',
      })
      macro('vd', {
        from: points.waistDartRight,
        to: points.shoulderDartOutside,
        x: pLeft.x - sa - 25,
        id: 'hemToShoulderDart',
      })
      macro('vd', {
        from: points.snippet,
        to: points.shoulderDartOutside,
        x: pLeft.x - sa - 15,
        id: 'shoulderDartToDartPoint',
      })

      const pArmholeLeft = paths.armhole.edge('left')
      macro('hd', {
        from: points.waistDartRight,
        to: pArmholeLeft,
        y: points.sideHemInitial.y + sa + 5,
        id: 'hemDartToRight',
      })
      macro('vd', {
        from: pArmholeLeft,
        to: points.sideHemInitial,
        x: points.sideHemInitial.x + sa + 25,
        id: 'hemSideToRight',
      })
    } else {
      const pTop = paths.princessSeam.edge('top')
      macro('hd', {
        from: pLeft,
        to: points.armholeOutsidePitchCp1,
        y: pTop.y - sa - 35,
        id: 'leftToArmhole',
      })
      macro('hd', {
        from: pLeft,
        to: points.armholeDartOutside,
        y: pTop.y - sa - 25,
        id: 'leftToArmholeDart',
      })
      macro('hd', {
        from: pLeft,
        to: pTop,
        y: pTop.y - sa - 15,
        id: 'leftToTop',
      })
      macro('vd', {
        from: points.waistDartRight,
        to: pTop,
        x: pLeft.x - sa - 25,
        id: 'hemToTop',
      })
      macro('vd', {
        from: points.snippet,
        to: pTop,
        x: pLeft.x - sa - 15,
        id: 'topToDartPoint',
      })
      macro('vd', {
        from: points.armholeDartOutside,
        to: points.sideHemInitial,
        x: points.sideHemInitial.x + sa + 25,
        id: 'sideHemToArmholeDart',
      })
      macro('vd', {
        from: pTop,
        to: points.sideHemInitial,
        x: points.sideHemInitial.x + sa + 35,
        id: 'sideHemToTop',
      })
    }

    if (options.withPocket) {
      // hide this part, use frontoutsideabove and frontoutsidebelow instead
      part.hide()
    }

    return part
  },
}
