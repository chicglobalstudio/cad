import { front } from './front.mjs'
import { back } from './back.mjs'
import { Point } from '@freesewing/core'

const J = (o) => JSON.parse(JSON.stringify(o))

export const waistband = {
  name: 'crux.waistband',
  after: [front, back],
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
      wb_store: J(store),
    })

    const waistLengthBack = store.get('waistLengthBack')
    const waistLengthFront = store.get('waistLengthFront')
    const flyWidth = store.get('flyWidth')
    const waistLength = waistLengthBack + waistLengthFront + flyWidth * 0.5
    const waistBandWidth = measurements.waistToFloor * options.waistBandWidth

    console.log({
      waistLengthBack: waistLengthBack,
      waistLengthFront: waistLengthFront,
      flyWidth: flyWidth,
      waistLength: waistLength,
      waistBandWidth: waistBandWidth,
    })

    points.topLeft = new Point(0, 0)

    switch (options.waistbandType) {
      case 'standard':
      case 'elastic':
        points.topMiddle = new Point(waistBandWidth, 0)
        points.topRight = new Point(waistBandWidth * 2, 0)
        points.bottomLeft = points.topLeft.shift(270, waistLength)
        points.bottomMiddle = points.topMiddle.shift(270, waistLength)
        points.bottomRight = points.topRight.shift(270, waistLength)

        paths.seam = new Path()
          .move(points.topLeft)
          .line(points.bottomLeft)
          .line(points.bottomRight)
          .line(points.topRight)
          .line(points.topLeft)
          .close()
          .attr('class', 'fabric')

        paths.fold = new Path()
          .move(points.topMiddle)
          .line(points.bottomMiddle)
          .attr('class', 'fabric dashed')
          .setText('fold', 'text-s center')

        break
      case 'ribknit':
        break
    }

    points.gridAnchor = points.topMiddle.clone()

    store.cutlist.addCut({ cut: 1, from: 'fabric', onFole: true })

    points.logo = points.topMiddle.shiftFractionTowards(points.bottomMiddle, 0.3)
    snippets.logo = new Snippet('logo', points.logo)

    points.title = points.topMiddle.shiftFractionTowards(points.bottomMiddle, 0.7)
    macro('title', {
      nr: 10,
      at: points.title,
      title: 'waistband',
      align: 'center',
      rotation: 90,
      scale: 0.7,
    })

    macro('cutonfold', { from: points.bottomLeft, to: points.bottomRight })

    if (sa) {
      paths.sa = paths.seam.offset(sa).attr('class', 'fabric sa')
    }

    return part
  },
}
