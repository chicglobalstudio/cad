import { backInside as nobleBackInside } from '@freesewing/noble'
import { frontInside as sashaFrontInside } from '@freesewing/sasha'

export const backOutside = {
  name: 'sasha.backOutside',
  from: nobleBackInside,
  after: sashaFrontInside,
  hide: { from: true },
  draft: ({ sa, store, Point, points, Path, paths, Snippet, snippets, options, macro, part }) => {
    // Hide Noble paths
    for (const key of Object.keys(paths)) paths[key].hide()
    // for (const i in snippets) delete snippets[i] // keep the notches etc

    // take Noble paths, split into convenient pieces
    // NOTE: nobleBackInside is drawn from cbNeck to waistCenter to dart to waistSide to armhole etc
    // NOTE: halvesA can be empty if noble does not create a dart
    // when that happens, use dartBottomRight instead
    let halvesA = paths.insideSeam.split(points.dartTip)
    if (!halvesA[1]) {
      halvesA = paths.insideSeam.split(points.dartBottomRight)
    }
    const halvesB = halvesA[1].split(points.dartBottomRight)
    const halvesC = halvesB[1].split(points.waistSide)
    const halvesD = halvesC[1].split(points.armhole)
    const halvesE = halvesD[1].split(points.shoulderPoint)

    const nobleDartRightHalf = halvesB[0]
    const nobleSide = halvesD[0]
    const nobleArmholeCurve = halvesE[0]

    // skirt portion consists of a rectangle and a 'godet' (but as one piece)
    points.sideSkirtHem = points.waistSide.shift(270, store.get('skirtLength'))
    points.godetStart = points.dartBottomRight.shift(270, store.get('skirtLength'))
    points.godetEnd = points.dartBottomRight.shift(
      270 - store.get('skirtDartAngle'),
      store.get('skirtLength')
    )

    // code below is copied from backinside
    // separate the armhole 1/3 of the way down = 2/3 of the way up
    points.armholeSplit = nobleArmholeCurve.shiftFractionAlong(2 / 3)
    const halvesArmhole = nobleArmholeCurve.split(points.armholeSplit)
    const lowerArmholeCurve = halvesArmhole[0] // backinside uses [1] instead

    // roughly circular path from point of tip to armhole split to bottom of armhole
    const nobleDartToArmhole = new Path()
      .move(points.dartTip)
      .curve(
        points.dartTip.shift(90, -points.dartTip.dy(points.armholeSplit) * 0.4),
        points.armholeSplit.shift(180, -points.armholeSplit.dx(points.dartTip) * 0.5),
        points.armholeSplit
      )

    // assemble the seam from these paths
    paths.outsideSeam = new Path()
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
      .join(nobleSide)
      .join(lowerArmholeCurve)
      .join(nobleDartToArmhole.reverse())
      .join(nobleDartRightHalf || new Path().move(points.dartBottomRight)) // go through dartBottomRight either way
      .line(points.godetEnd) // close() is not enough to get a good seam allowance
      .close()
      .addClass('fabric')

    // mark the waist line with notches
    macro('sprinkle', {
      snippet: 'notch',
      on: ['waistSide', 'dartBottomRight'],
    })

    // cutlist
    store.cutlist.setCut({ cut: 2, from: 'fabric', onFold: false })

    // grainline
    macro('grainline', {
      from: points.armhole.shift(0, -20),
      to: points.sideSkirtHem.shift(0, -20),
    })

    // title
    points.titleAnchor = points.dartTip.shiftFractionTowards(points.waistSide, 0.25)
    macro('title', {
      at: points.titleAnchor,
      nr: 4,
      title: 'backOutside',
    })

    if (sa) paths.sa = paths.outsideSeam.offset(sa).attr('class', 'fabric sa')

    macro('hd', {
      from: points.dartBottomRight,
      to: points.sideSkirtHem,
      y: points.dartBottomRight.y + 15,
      id: 'dartToSide',
    })
    macro('hd', {
      from: points.armholeSplit,
      to: points.armhole,
      y: points.armholeSplit.y - sa - 15,
      id: 'armholeHorizontal',
    })
    macro('hd', {
      from: points.dartTip,
      to: points.armholeSplit,
      y: points.armholeSplit.y - sa - 15,
      id: 'dartTipToArmhole',
    })
    macro('hd', {
      from: points.dartTip,
      to: points.armhole,
      y: points.armholeSplit.y - sa - 25,
      id: 'middleToDartTip',
    })

    let extraOffset = 0
    if (options.dartPosition != 'shoulder') {
      macro('vd', {
        from: points.armholeSplit,
        to: points.armhole,
        x: points.armhole.x + sa + 15,
        id: 'armholeVertical',
      })
    }
    macro('vd', {
      from: points.dartTip,
      to: points.armholeSplit,
      x: points.dartTip.x - sa - 15,
      id: 'dartPointToSplit',
    })
    macro('vd', {
      from: points.dartTip,
      to: points.dartBottomRight,
      x: points.dartTip.x - sa - 15,
      id: 'dartPointToWaist',
    })

    macro('vd', {
      from: points.dartBottomRight,
      to: points.waistSide,
      x: points.waistSide.x + 25,
      id: 'waistVertical',
    })
    macro('vd', {
      from: points.sideSkirtHem,
      to: points.armhole,
      x: points.armhole.x + sa + 15,
      id: 'hemToArmhole',
    })
    macro('vd', {
      from: points.sideSkirtHem,
      to: points.armhole,
      x: points.armhole.x - sa - 25,
      id: 'hemToHps',
    })
    macro('hd', {
      from: points.godetStart,
      to: points.sideSkirtHem,
      y: points.sideSkirtHem.y + sa + 15,
      id: 'middleToGodetStart',
    })
    macro('hd', {
      from: points.godetEnd,
      to: points.godetStart,
      y: points.sideSkirtHem.y + sa + 15,
      id: 'godetWidth',
    })
    macro('hd', {
      from: points.godetEnd,
      to: points.sideSkirtHem,
      y: points.sideSkirtHem.y + sa + 25,
      id: 'middleToGodetEnd',
    })
    macro('vd', {
      from: points.sideSkirtHem,
      to: points.godetEnd,
      x: points.godetEnd.x - sa - 15,
      id: 'hemVertical',
    })

    return part
  },
}
