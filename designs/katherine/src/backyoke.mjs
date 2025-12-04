import { back } from './back.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const backYoke = {
  from: back,
  name: 'katherine.backYoke',
  measurements: [],
  plugins: [pathUtilsPlugin],
  options: {},
  draft: ({
    absoluteOptions,
    expand,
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

    paths.backTopOutside.unhide()
    store.set('backTopOutside', paths.backTopOutside.length())

    const po = options.paperlessOffset

    points.backYokeBottomRear = paths.sideBack.intersectsY(
      points.cbTop.y + measurements.waistToHips + absoluteOptions.sideDrop
    )[0]

    points.ccbSideBottomCp = points.ccbSideBottom.shift(
      180,
      points.backYokeBottomRear.dx(points.ccbSideBottom) * options.yokeBottomCurvature
    )

    const [yoke, skirt] = paths.sideBack.split(points.backYokeBottomRear)
    paths.backYokeSide = yoke.reverse()
    paths.backSkirtSide = skirt.reverse().hide()

    paths.backYokeBottom = new Path()
      .move(points.ccbSideBottom)
      .curve_(points.ccbSideBottomCp, points.backYokeBottomRear)

    paths.csbcb = new Path().move(points.backSideTop).line(points.ccbSideBottom)

    points.title = points.ccbSideBottom.shiftFractionTowards(points.cbSideTop, 0.5)

    points.glBottom = points.ccbSideBottom.shiftFractionTowards(points.cbSideTop, 0.875)
    points.glTop = points.ccbSideBottom.shiftFractionTowards(points.cbSideTop, 0.125)
    store.cutlist.setCut({ from: 'fabric', cut: 2 })

    paths.yokeBack = paths.backYokeBottom.join(paths.csbcb).hide()

    points.bysWaist = paths.backWaistFull.intersects(paths.csbcb)[0]
    paths.byWaist = paths.backWaistFull
      .split(points.bysWaist)[0]
      .reverse()
      .addClass('note help')
      .addText('katherine:waist', 'text-sm note')

    if (sa) {
      paths.sa = macro('sa', {
        paths: ['csbcb', 'backYokeBottom', 'backYokeSide', null],
        mode: 'cut',
      })
    }

    if (absoluteOptions.bindingWidth) {
      paths.csBackBinding = paths.backTopOutside
        .clone()
        .translate(0, absoluteOptions.bindingWidth)
        .reverse()
        .addClass('help mark')
        .addText(
          options.biasBinding ? 'katherine:biasBinding' : 'katherine:selfBinding',
          `${expand ? 'left' : 'center'} mark`
        )
    }

    macro('hd', {
      to: points.cbSideTop,
      from: points.backSideTop,
      y: points.backSideTop.y - po,
      id: 'fbTop',
    })

    macro('hd', {
      to: points.backYokeBottomRear,
      from: points.cbSideTop,
      y: points.backSideTop.y - po,
      id: 'fbTops',
    })

    macro('hd', {
      to: points.csbWaist,
      from: points.ccbSideBottom,
      y: points.backYokeBottomRear.y + po,
      id: 'fbBottomf',
    })

    macro('hd', {
      to: points.backYokeBottomRear,
      from: points.csbWaist,
      y: points.backYokeBottomRear.y + po,
      id: 'fbBottomr',
    })

    macro('vd', {
      from: points.ccbSideBottom,
      to: points.backSideTop,
      x: points.backSideTop.x - po,
      id: 'ccbBack',
    })

    macro('vd', {
      to: points.csbWaist,
      from: points.backYokeBottomRear,
      x: points.backYokeBottomRear.x + po + sa,
      id: 'fbsb',
    })

    macro('vd', {
      to: points.cbSideTop,
      from: points.csbWaist,
      x: points.cbSideTop.x + po + sa,
      id: 'fbst',
    })

    macro('grainline', {
      from: points.glTop,
      to: points.glBottom,
      offset: -po,
    })

    macro('title', {
      at: points.title,
      nr: 6,
      title: 'backYoke',
      align: 'center',
      scale: 0.8,
    })

    return part
  },
}
