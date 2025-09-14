import { frontInside as sashaFrontInside } from '@freesewing/sasha'
import { frontOutside as sashaFrontOutside } from '@freesewing/sasha'
import { pocket } from './parts/pocket/pocket.mjs'

/* // method to cut a (closed) path in two pieces using a second path (rest of the path is discarded)
const chopPath = (pathToCut, pathThatCuts) => {
	let intersections = pathToCut.intersects(pathThatCuts)
	
	if (~intersections) {// no intersections found
		return pathToCut
	} else if ( length(intersections) ~= 2 ) {
		log.error("could not chop path; more than two intersections found")
	} else {
		 */

export const frontOutsideAbove = {
  name: 'sasha.frontOutsideAbove',
  from: sashaFrontOutside,
  after: pocket,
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
    if (!options.withPocket) {
      return part.hide()
    }

    // Hide frontoutside (=single piece) paths
    for (const key of Object.keys(paths)) paths[key].hide()
    // for (const i in snippets) delete snippets[i] // keep the notches etc

    // now cut this in half to insert the pocket

    let pathToCut = paths.seam
    let pathThatCuts = paths.pocketOpening

    let opToCut = pathToCut.ops[1]
    let opThatCuts = pathThatCuts.ops[1]

    console.log(opToCut)

    let intersections = pathThatCuts.intersects(pathToCut)
    let startInd = 0 // index of the intersection
    let pathThatCuts_ext

    if (intersections.length < 2) {
      console.log('not enough intersections, trying again with pathThatCuts reversed')
      // first, try reversing the cutting path
      console.log('pathThatCuts before calling reverse', pathThatCuts)
      intersections = pathThatCuts.reverse().intersects(pathToCut)
      console.log('pathThatCuts after calling reverse before intersects', pathThatCuts)
      startInd = 1

      // check which intersection is closer to the start of the path
      // NOTE: this depends on the order of both paths, so difficult to predict
      if (
        intersections.length > 1 &&
        intersections[startInd].dist(pathThatCuts.start()) >
          intersections[(startInd + 1) % 2].dist(pathThatCuts.start())
      ) {
        startInd = 0
      }

      if (intersections.length < 2) {
        console.log('not enough intersections, extending pathThatCuts')
        // try again with pathThatCuts extended slightly
        let longerHead = new Path()
          .move(pathThatCuts.shiftAlong(10).shiftOutwards(pathThatCuts.start(), 10))
          .line(pathThatCuts.start())

        let longerTail = new Path()
          .move(pathThatCuts.end())
          .line(
            pathThatCuts
              .shiftAlong(pathThatCuts.length() - 10)
              .shiftOutwards(pathThatCuts.end(), 10)
          )

        pathThatCuts_ext = longerHead
          .join(pathThatCuts)
          .join(longerTail)
          .addClass('lining help stroke-xl')
          .clean()

        //paths.pathThatCuts = pathThatCuts_ext // just to display the path

        intersections = pathThatCuts_ext.intersects(pathToCut)
        startInd = 0 // pathThatCuts_ext is not reversed
      } else {
        // TODO: be consistent about _ext vs _orig...
        pathThatCuts_ext = pathThatCuts
        // let pathThatCuts_ext = pathThatCuts
      }
    } else {
      // TODO: be consistent about _ext vs _orig...
      pathThatCuts_ext = pathThatCuts
    }

    // sanity check: which intersection is closer to the start of the path?
    if (
      intersections.length > 1 &&
      intersections[startInd].dist(pathThatCuts_ext.start()) >
        intersections[(startInd + 1) % 2].dist(pathThatCuts_ext.start())
    ) {
      console.warn('intersections found to be in opposite order')
      startInd = 1
    }
    console.log('pathToCut', pathToCut, 'pathThatCuts_ext', pathThatCuts_ext)

    if (!intersections) {
      // no intersections found
      // return pathToCut
      console.log('no intersections found')
      log.info('no intersection found')
    } else if (intersections.length < 2) {
      console.log('intersections', intersections)
      console.log('could not chop path; less than two intersections found')
      log.info('could not chop path; less than two intersections found')
    } else if (intersections.length > 2) {
      console.log('intersections', intersections)
      console.log('could not chop path; more than two intersections found')
      log.info('could not chop path; more than two intersections found')
    } else {
      console.log(
        'attempting to chop path using intersections',
        intersections,
        'and start ind',
        startInd
      )
      log.info('attempting to chop path')

      // NOTE: intersections are returned in the order of the first path
      /*       points.firstX = intersections[startInd].addCircle(10, 'lining').addCircle(20, 'lining')
      points.lastX = intersections[(startInd + 1) % 2]
        .addCircle(10, 'fabric')
        .addCircle(20, 'fabric') */

      // NOTE: attempting to split is the easiest way to find out whether a point sits on the path
      let halvesOfToCut = pathToCut.split(intersections[startInd])
      let halvesOfToCutA = halvesOfToCut[0].split(intersections[(startInd + 1) % 2])
      let halvesOfToCutB = halvesOfToCut[1].split(intersections[(startInd + 1) % 2])
      let sameDirection // whether order of intersections matches between ToCut and ThatCuts
      console.log(
        'halvesOfToCut',
        halvesOfToCut,
        'halvesOfToCutA',
        halvesOfToCutA,
        'halvesOfToCutB',
        halvesOfToCutB
      )
      if (halvesOfToCutA[0]) {
        console.log('halves2', halvesOfToCutA)
        sameDirection = false
        paths.begin = halvesOfToCutA[0].addClass('lining help stroke-xl')
        paths.middle = halvesOfToCutA[1].addClass('various help stroke-xl')
        paths.end = halvesOfToCut[1].addClass('canvas help stroke-xl')
      } else {
        console.log('halves2', halvesOfToCutB)
        sameDirection = true
        paths.begin = halvesOfToCut[0].addClass('lining help stroke-xl')
        paths.middle = halvesOfToCutB[0].addClass('various help stroke-xl')
        paths.end = halvesOfToCutB[1].addClass('canvas help stroke-xl')
      }

      let halvesOfThatCuts = pathThatCuts_ext.split(intersections[startInd])
      console.log('halvesOfThatCuts', halvesOfThatCuts)
      // other section is found either in the first half or the second
      // whichever split failed will return two null values (in an array)
      let halvesOfThatCutsA = !halvesOfThatCuts[0]
        ? false
        : halvesOfThatCuts[0].split(intersections[(startInd + 1) % 2])
      let halvesOfThatCutsB = !halvesOfThatCuts[1]
        ? false
        : halvesOfThatCuts[1].split(intersections[(startInd + 1) % 2])

      // NOTE: if pathThatCuts does not extend outside pathToCut, either
      // - halvesOfThatCuts[1] will be a Path with zero length, halvesOfThatCutsA[0] will be null, halvesOfThatCutsB will be [null, null]
      // - (speculative) halvesOfThatCuts[0] will be a Path with zero length, halvesOfThatCutsB[1] will be null

      console.log(
        'halvesOfThatCutsA',
        halvesOfThatCutsA,
        'halvesOfThatCutsB',
        halvesOfThatCutsB,
        'intersections',
        intersections
      )

      if (halvesOfThatCutsB[0]) {
        paths.chopper = halvesOfThatCutsB[0]
      } else {
        if (!halvesOfThatCutsA) {
          console.log('splitting failed, use full cutting path')
          paths.chopper = pathThatCuts_ext
        } else {
          // use halvesOfThatCutsA together with middle
          paths.chopper = halvesOfThatCutsA[1]
        }
      }
      console.log('chopper', paths.chopper)

      console.log('begin', paths.begin, 'middle', paths.middle, 'end', paths.end)

      console.log('parts chopped, about to recombine')

      // instead of the pocket opening, insert the pocket edges
      let pocketEdges = store.get('pocketEdges')
      //paths.pocketEdges = pocketEdges.addClass('interface help stroke-xl') // make it visible
      console.log('pocketEdges', pocketEdges)
      if (sameDirection) {
        //(halvesOfThatCutsB[0]) {
        // use halvesOfThatCutsB together with begin and end
        console.log('using pathThatCuts instead of middle')

        paths.chopped = paths.begin
          .join(pocketEdges)
          .join(paths.end)
          .addClass('fabric sa stroke-2xl')
        //.hide()
      } else {
        console.log('using middle followed by pathThatCuts')

        paths.chopped = paths.middle.join(pocketEdges)
      }

      // mark the above/pocket transition with notches
      snippets.pocketStart = new Snippet('notch', points.pocketStart)
      snippets.pocketEnd = new Snippet('notch', points.pocketEnd)

      store.set('directionForBelow', !sameDirection) // below part uses the opposite direction

      // hide the parts
      paths.begin.hide()
      paths.middle.hide()
      paths.end.hide()
      paths.chopper.hide()

      log.info('path was chopped')

      paths.seam = paths.chopped //.hide()
    }
    /*    // end of 'chop' macro */

    macro('title', {
      at: points.titleAnchor,
      nr: 2,
      title: 'frontOutsideAbove',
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
