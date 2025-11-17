import { front } from './front.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const frontYoke = {
  from: front,
  name: 'katherine.frontYoke',
  measurements: [],
  plugins: [pathUtilsPlugin],
  options: {},
  draft: ({
    absoluteOptions,
    macro,
    measurements,
    options,
    part,
    Path,
    paths,
    points,
    sa,
    Snippet,
    snippets,
    store,
  }) => {
    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const po = options.paperlessOffset

    paths.frontTopOutside.unhide()
    paths.csFrontBinding.unhide()

    points.frontYokeBottomRear = paths.sideFront.intersectsY(
      points.cfTop.y + measurements.waistToHips + absoluteOptions.sideDrop
    )[0]

    points.ccfSideBottomCp = points.ccfSideBottom.shift(
      180,
      points.frontYokeBottomRear.dx(points.ccfSideBottom) * options.yokeBottomCurvature
    )

    const [yoke, skirt] = paths.sideFront.split(points.frontYokeBottomRear)
    paths.frontYokeSide = yoke
    paths.frontSkirtSide = skirt.hide()

    paths.frontYokeBottom = new Path()
      .move(points.frontYokeBottomRear)
      ._curve(points.ccfSideBottomCp, points.ccfSideBottom)

    paths.csfcf = new Path().move(points.ccfSideBottom).line(points.frontSideTop)

    points.title = points.ccfSideBottom.shiftFractionTowards(points.cfSideTop, 0.5)

    points.glTop = points.ccfSideBottom.shiftFractionTowards(points.cfSideTop, 0.875)
    points.glBottom = points.ccfSideBottom.shiftFractionTowards(points.cfSideTop, 0.125)
    store.cutlist.setCut({ from: 'fabric', cut: 2 })

    paths.yokeFront = paths.frontYokeBottom.join(paths.csfcf).hide()

    points.fysWaist = paths.frontWaistFull.intersects(paths.csfcf)[0]
    paths.fyWaist = paths.frontWaistFull
      .split(points.fysWaist)[0]
      .addClass('note help')
      .addText('katherine:waist', 'text-sm note')

    if (sa) {
      paths.sa = macro('sa', {
        paths: ['frontYokeSide', 'frontYokeBottom', 'csfcf', null],
        mode: 'cut',
      })
    }

    macro('hd', {
      from: points.cfSideTop,
      to: points.frontSideTop,
      y: points.frontSideTop.y - po,
      id: 'fyTop',
    })

    macro('hd', {
      from: points.frontYokeBottomRear,
      to: points.cfSideTop,
      y: points.frontSideTop.y - po,
      id: 'fyTops',
    })

    macro('hd', {
      from: points.csfWaist,
      to: points.ccfSideBottom,
      y: points.frontYokeBottomRear.y + po,
      id: 'fyBottomf',
    })

    macro('hd', {
      from: points.frontYokeBottomRear,
      to: points.csfWaist,
      y: points.frontYokeBottomRear.y + po,
      id: 'fyBottomr',
    })

    macro('vd', {
      to: points.ccfSideBottom,
      from: points.frontSideTop,
      x: points.frontSideTop.x + po,
      id: 'ccfFront',
    })

    macro('vd', {
      from: points.csfWaist,
      to: points.frontYokeBottomRear,
      x: points.frontYokeBottomRear.x - po - sa,
      id: 'fysb',
    })

    macro('vd', {
      from: points.cfSideTop,
      to: points.csfWaist,
      x: points.cfSideTop.x - po - sa,
      id: 'fyst',
    })

    macro('grainline', {
      from: points.glTop,
      to: points.glBottom,
      offset: -po,
    })

    macro('title', {
      at: points.title,
      nr: 3,
      title: 'frontYoke',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
