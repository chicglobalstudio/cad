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
    pocketCurve: { pct: 54, min: 0, max: 100, menu: 'style' }, //54% just looks good to me
    pocketOpeningHeight: { pct: 65, min: 0, max: 150, menu: 'style' }, // default is rather arbitrary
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
    // NOTE: nobleFrontOutside is drawn from waistDartLeft to sideHem to armhole (etc)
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
    //.addClass('note help')

    // mark the waist line with notches
    macro('sprinkle', {
      snippet: 'notch',
      on: ['sideHem', 'waistDartRight'],
    })

    // now cut this in half to insert the pocket
    // base position is wrist height, approximated by assuming shoulder and hps are same height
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
    store.set('pocketWidth', pocketWidth)

    points.cpPocket = points.pocketEnd.shift(0, options.pocketCurve * pocketWidth)

    paths.pocketOpening = new Path()
      .move(points.pocketStart)
      ._curve(points.cpPocket, points.pocketEnd)

    // TODO: turn this into a macro
    //let pathToCut = new Path().move(points.waistDartRight).line(points.godetEnd)
    /*     let pathToCut = new Path()
      .move(points.waistDartRight)
      .line(points.sideHemInitial)
      .line(points.sideSkirtHem)
      .line(points.godetStart)
      .close()
      .addClass('lining stroke-xl') */
    let pathToCut = paths.seam //.translate(0.001,0.001)
    // let pathThatCuts = new Path()
    // .move(points.pocketStart.shift(0,pocketWidth/10))
    // .line(points.pocketEnd.shift(180,pocketWidth/10))
    let pathThatCuts = paths.pocketOpening.reverse() //.hide()
    //paths.pathToCut = pathToCut // make it visible
    //paths.pathThatCuts = pathThatCuts

    let opToCut = pathToCut.ops[1]
    let opThatCuts = pathThatCuts.ops[1]

    console.log(opToCut)

    let temp_points
    /*     if (opToCut.type === 'line') {
      paths.bound_a = pathToCut
      paths.bound_b = pathToCut
    } else {
      temp_points = [opToCut.cp1, opToCut.cp2, opToCut.to]
      temp_points.sort((a, b) => a.slope(pathToCut.start) - b.slope(pathToCut.start))

      console.log(temp_points)

      points.A = temp_points[0].clone()
      points.B = temp_points[2].clone()

      paths.bound_a = new Path()
        .move(temp_points[0])
        .line(temp_points[0].shiftTowards(pathToCut.start, 10))
      paths.bound_b = new Path()
        .move(temp_points[2])
        .line(temp_points[2].shiftTowards(pathToCut.start, 10))
    } */
    if (opThatCuts.type === 'line') {
      paths.bound_c = pathThatCuts
      paths.bound_d = pathThatCuts
    } else {
      temp_points = [opThatCuts.cp1, opThatCuts.cp2, opThatCuts.to]
      //temp_points.sort((a, b) => a.slope(pathThatCuts.start) - b.slope(pathThatCuts.start))

      // TODO: fix this (meant to identify the appropriate path section(s))
      /*       paths.bound_c = new Path()
        .move(temp_points[0])
        .line(temp_points[0].shiftTowards(pathThatCuts.start,10))
      paths.bound_d = new Path()
        .move(temp_points[2])
        .line(temp_points[2].shiftTowards(pathThatCuts.start,10))      
      paths.bound_e = new Path()
        .move(temp_points[1])
        .line(temp_points[1].shiftTowards(pathThatCuts.start,10)) */
    }

    // TODO: specify path sections and use utils.curvesIntersect
    //let intersections = pathToCut.intersects(pathThatCuts)
    let intersections = pathThatCuts.intersects(pathToCut)
    let pathThatCuts_ext

    if (intersections.length < 2) {
      console.log('not enough intersections, extending pathThatCuts')
      // try again with pathThatCuts extended slightly
      let longerHead = new Path()
        .move(pathThatCuts.shiftAlong(10).shiftOutwards(pathThatCuts.start(), 10))
        .line(pathThatCuts.start())

      let longerTail = new Path()
        .move(pathThatCuts.end())
        .line(
          pathThatCuts.shiftAlong(pathThatCuts.length() - 10).shiftOutwards(pathThatCuts.end(), 10)
        )

      //let pathThatCuts_ext = longerHead.combine(pathThatCuts).combine(longerTail).addClass('lining help stroke-xl')
      let pathThatCuts_ext = longerHead
        .join(pathThatCuts)
        .join(longerTail)
        .addClass('lining help stroke-xl')
        .clean()

      paths.pathThatCuts = pathThatCuts_ext // just to display the path

      let intersections = pathThatCuts_ext.intersects(pathToCut)
      // let pathThatCuts_ext = pathThatCuts
    } else {
      // TODO: be consistent about _ext vs _orig...
      pathThatCuts_ext = pathThatCuts
    }

    console.log('pathToCut', pathToCut, 'pathThatCuts_ext', pathThatCuts_ext)

    if (!intersections) {
      // (intersections && intersections.length < 1) { <== remember, use ! for NOT, not ~...
      // no intersections found
      // return pathToCut
      console.log('no intersections found')
      log.info('no intersection found')
      // NOTE: this is where we're ending up (check the FreeSewing logs, not those in the console)
    } else if (intersections.length < 2) {
      console.log('intersections', intersections)
      console.log('could not chop path; less than two intersections found')
      log.info('could not chop path; less than two intersections found')
    } else if (intersections.length > 2) {
      console.log('intersections', intersections)
      console.log('could not chop path; more than two intersections found')
      log.info('could not chop path; more than two intersections found')
    } else {
      console.log('attempting to chop path')
      log.info('attempting to chop path')

      points.firstX = intersections[0].addCircle(10, 'lining').addCircle(20, 'lining')
      points.lastX = intersections[1].addCircle(10, 'fabric').addCircle(20, 'fabric')

      let halves = pathToCut.split(intersections[0])
      paths.begin = halves[0].addClass('lining help stroke-xl')
      let halves2 = halves[1].split(intersections[1])
      paths.middle = halves2[0].addClass('various help stroke-xl')
      paths.end = halves2[1].addClass('canvas help stroke-xl')

      let halves3 = pathThatCuts_ext.split(intersections[0])
      // other section is found either in the first half or the second
      // whichever split failed will return two null values (in an array)
      let halves4 = halves3[0].split(intersections[1])
      let halves5 = halves3[1].split(intersections[1])

      // NOTE: if pathThatCuts does not extend outside pathToCut, either
      // - halves3[1] will be a Path with zero length, halves4[0] will be null, halves5 will be [null, null]
      // - (speculative) halves3[0] will be a Path with zero length, halves5[1] will be null

      console.log(
        'halves3',
        halves3,
        'halves4',
        halves4,
        'halves5',
        halves5,
        'intersections',
        intersections
      )

      if (halves5[0]) {
        // use halves5 together with begin and end
        paths.chopper = halves5[0].addClass('interface help stroke-xl')

        paths.chopped = paths.begin
          .join(paths.chopper)
          .join(paths.end)
          .addClass('fabric sa stroke-2xl')
      } else {
        // use halves4 together with middle
        paths.chopper = halves4[1].addClass('interface help stroke-xl')

        paths.chopped = paths.middle.join(paths.chopper).addClass('fabric sa stroke-2xl')
      }

      //      paths.middle = halves4[0].addClass('interface help stroke-xl')

      console.log('parts chopped, about to recombine')

      /*console.log(paths.begin, paths.middle, paths.end)
       paths.chopped = paths.begin
        .join(paths.middle)
        .join(paths.end)
        .addClass('fabric sa stroke-2xl') 

       // return paths.chopped // <-- once I turn this into a macro, that is
      log.info('path was chopped')
      */
    }
    /*    // end of 'chop' macro */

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

    return part
  },
}
