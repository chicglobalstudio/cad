import { frontOutsideAbove as sashaFrontOutsideAbove } from '@freesewing/sasha'

/* // method to cut a (closed) path in two pieces using a second path (rest of the path is discarded)
const chopPath = (pathToCut, pathThatCuts) => {
	let intersections = pathToCut.intersects(pathThatCuts)
	
	if (~intersections) {// no intersections found
		return pathToCut
	} else if ( length(intersections) ~= 2 ) {
		log.error("could not chop path; more than two intersections found")
	} else {
		 */

export const frontOutsideBelow = {
  name: 'sasha.frontOutsideBelow',
  from: sashaFrontOutsideAbove,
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
    // Hide frontoutsideabove paths
    for (const key of Object.keys(paths)) paths[key].hide()
    // for (const i in snippets) delete snippets[i] // keep the notches etc

    //reuse paths.begin, .middle, .end and .chopper from frontoutsideabove

    console.log('reusing chopped parts, about to recombine')
    if (store.get('directionForBelow')) {
      // use halvesOfThatCutsB together with begin and end
      console.log('using pathThatCuts instead of middle')

      paths.chopped = paths.begin
        .join(paths.chopper.reverse())
        .join(paths.end)
        .addClass('fabric sa stroke-2xl')
      //.hide()
    } else {
      console.log('using middle followed by pathThatCuts')

      paths.chopped = paths.middle.join(paths.chopper.reverse()).addClass('fabric sa stroke-2xl') //.hide()
    }

    // hide the parts
    paths.begin.hide()
    paths.middle.hide()
    paths.end.hide()

    /*       console.log(paths.begin, paths.middle, paths.end)
     paths.chopped = paths.begin
      .join(paths.middle)
      .join(paths.end)
      .addClass('fabric sa stroke-2xl') 

     // return paths.chopped // <-- once I turn this into a macro, that is
    log.info('path was chopped') */

    paths.seam = paths.chopped

    macro('title', {
      at: points.titleAnchor,
      nr: 2,
      title: 'frontOutsideBelow',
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
