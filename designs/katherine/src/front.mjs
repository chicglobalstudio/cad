import { pctBasedOn, cbqc } from '@freesewing/core'
import { front as sarahFront } from '@freesewing/sarah'
import { base } from './base.mjs'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

export const front = {
  from: sarahFront,
  name: 'katherine.front',
  plugins: [pathUtilsPlugin],
  hide: { from: true },
  after: [base],
  measurements: ['waistToUnderbust', 'underbust', 'waistToHips'],
  options: {
    biasBinding: {
      bool: false,
      menu: 'style',
    },
    corseletFrontDrop: {
      pct: 33,
      min: 0,
      max: 100,
      ...pctBasedOn('waistToHips'),
      menu: 'style',
    },
    corseletFrontRise: {
      pct: 105,
      min: 50,
      max: 125,
      ...pctBasedOn('waistToUnderbust'),
      menu: 'style',
    },
    frontWidth: {
      pct: 33,
      min: 5,
      max: 75,
      toAbs: (val, { measurements }, mergeOptions) => {
        return val * (measurements.waist / 4)
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return Math.round((10000 * val) / (measurements.waist / 4)) / 10000
      },
      menu: 'style',
    },
    frontDetailWidth: {
      pct: 10,
      min: 5,
      max: 20,
      toAbs: (val, { measurements }, mergeOptions) => {
        return (
          (val *
            (measurements.waist +
              mergeOptions.waistDrop * (measurements.hips - measurements.waist))) /
          4
        )
      },
      fromAbs: (val, { measurements }, mergeOptions) => {
        return (
          Math.round(
            (10000 * val) /
              (measurements.waist +
                mergeOptions.waistDrop * (measurements.hips - measurements.waist)) /
              4
          ) / 10000
        )
      },
      menu: 'style',
    },
  },
  draft: ({
    absoluteOptions,
    complete,
    expand,
    macro,
    measurements,
    options,
    paperless,
    part,
    Path,
    paths,
    Point,
    points,
    sa,
    Snippet,
    snippets,
    store,
  }) => {
    for (let key of Object.keys(paths)) paths[key].hide()
    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const po = options.paperlessOffset

    // Grab calculated dart sizes from parent
    const frontDartWidth = store.get('sarah.waistEaseFront')
    const frontDartLength = store.get('sarah.frontDartLength')
    const frontDartHalf = frontDartWidth / 2

    // A little preliminary trig to find the bottome of the dart based on the new option
    const theta = ((points.cfTop.angle(points.sfTop) - 90) * Math.PI) / 180
    const frontWidth = absoluteOptions.frontWidth
    const fdc = (frontWidth - Math.cos(theta) / frontDartLength) / Math.sin(theta)

    // Draft the dart location based on the calculated center distance.
    points.frontDartCenter = points.cfTop.shiftTowards(points.sfTop, fdc)
    points.frontDartBottom = points.frontDartCenter.shift(
      points.frontDartCenter.angle(points.cfTop) + -90,
      frontDartLength
    )

    points.frontDartRight = points.frontDartCenter.shiftTowards(points.cfTop, frontDartHalf)
    points.frontDartLeft = points.frontDartCenter.shiftTowards(points.sfTop, frontDartHalf)

    points.frontBottomSide = new Point(points.frontDartBottom.x, points.cfBottom.y)

    const phi =
      points.frontDartBottom.angle(points.frontDartLeft) -
      points.frontDartBottom.angle(points.frontDartRight)

    // Rotate points around dart bottom.
    points.frontBottomSideRotated = points.frontBottomSide.rotate(-phi, points.frontDartBottom)

    // Add some control points to round the bottom of the skirt.
    points.cfBottomCp = points.cfBottom.shiftFractionTowards(points.sideBottom, cbqc)

    points.ccfTop = points.cfTop.shift(90, absoluteOptions.corseletFrontRise)
    paths.centerFront = new Path().move(points.cfBottom).line(points.ccfTop)

    paths.sideFrontRotated = paths.sideFront.rotate(-phi, points.frontDartBottom).hide()
    points.sideFrontRTop = paths.sideFrontRotated.intersects(paths.sideFront)[0]

    const cSideLoc =
      (-(measurements.waist + options.sideRise * (measurements.underbust - measurements.waist)) /
        4) *
      (1 + options.corseletTopEase / 2)

    points.cfSideTop = points.cfTop.translate(cSideLoc, -absoluteOptions.sideRise)
    points.cfSideTopCp = points.cfSideTop.shift(0, points.cfSideTop.dx(points.ccfTop) * cbqc)

    points.cbSideTopRef = points.cfTop.translate(cSideLoc * 2, -absoluteOptions.sideRise)
    points.cbSideTopRefCp = points.cbSideTopRef.shift(
      0,
      points.cbSideTopRef.dx(points.ccfTop) * cbqc
    )

    paths.corseletFrontTopFull = new Path()
      .move(points.ccfTop)
      ._curve(points.cfSideTopCp, points.cfSideTop)
      .hide()

    store.set('frontTopFull', paths.corseletFrontTopFull.length())
    points.csfWaist = paths.sideFront
      .intersectsY(points.sfWaist.y)[0]
      .shift(0, store.get('sarah.frontDartWidth'))
    points.sfhTCpR = points.sfhTCp.rotate(-phi, points.frontDartBottom)
    points.sfhCpCR = points.sfhCpC.rotate(-phi, points.frontDartBottom)
    points.sfhBCpR = points.sfhBCp.rotate(-phi, points.frontDartBottom)
    points.sideSeatR = points.sideSeat.rotate(-phi, points.frontDartBottom)

    points.sideBottomR = points.sideBottom.rotate(-phi, points.frontDartBottom)

    points.ccfBottom = points.cfTop.shift(-90, absoluteOptions.corseletFrontDrop)

    paths.sideFront = new Path()
      .move(points.cfSideTop)
      .line(points.csfWaist)
      ._curve(points.sfhTCpR, points.sideFrontRTop)
      .join(paths.sideFrontRotated.split(points.sideFrontRTop)[1])
      .hide()

    points.ccfSideBottom = new Point(points.frontDartBottom.x, points.ccfBottom.y)

    points.bottomCp = points.sideBottomR.shiftFractionTowards(points.sideBottom, cbqc)
    paths.frontBottomFull = new Path()
      .move(points.sideBottomR)
      .curve(points.bottomCp, points.cfBottomCp, points.cfBottom)
      .hide()

    points.frontBottomSideSplit = paths.frontBottomFull.intersectsBeam(
      points.frontBottomSideRotated,
      points.ccfSideBottom
    )[0]

    const [side, front] = paths.frontBottomFull.split(points.frontBottomSideSplit)
    paths.frontPanelBottom = side.hide()
    paths.frontBottom = front

    paths.frontSideFlared = new Path()
      .move(points.ccfSideBottom)
      .line(points.frontBottomSideRotated)

    points.frontSideTop = paths.corseletFrontTopFull.intersectsX(points.ccfSideBottom.x)[0]
    paths.frontSideTop = new Path().move(points.frontSideTop).line(points.ccfSideBottom)

    const [inside, outside] = paths.corseletFrontTopFull.split(points.frontSideTop)
    paths.frontTopInside = inside
    paths.frontTopOutside = outside.hide()

    paths.frontWaistFull = new Path()
      .move(paths.sideFront.intersectsY(points.cfTop.y)[0])
      .line(points.cfTop)
      .hide()
    paths.frontWaist = paths.frontWaistFull
      .split(paths.frontWaistFull.intersects(paths.frontSideTop)[0])[1]
      .addClass('note help')
      .addText('katherine:waist', 'center text-sm note')

    if (complete) {
      let tpath = paths.corseletFrontTopFull.offset(-absoluteOptions.bindingWidth)

      let tmp = tpath.intersects(paths.centerFront)[0]

      tpath = tpath.split(tmp)[1]
      tmp = tpath.intersects(paths.frontSideTop)[0]
      const [front, side] = tpath.split(tmp)
      paths.frontBinding = front
        .reverse()
        .addClass('help mark')
        .addText(
          options.biasBinding ? 'katherine:biasBinding' : 'katherine:selfBinding',
          `${expand ? 'left' : 'center'} mark`
        )

      paths.csFrontBinding = side
        .reverse()
        .addClass('help mark')
        .addText(
          options.biasBinding ? 'katherine:biasBinding' : 'katherine:selfBinding',
          `${expand ? 'left' : 'center'} mark`
        )
        .hide()
    }

    const detailHalf =
      (absoluteOptions.frontDetailWidth > absoluteOptions.frontWidth
        ? absoluteOptions.frontWidth
        : absoluteOptions.frontDetailWidth) / 2

    if (absoluteOptions.frontDetailWidth < absoluteOptions.frontWidth) {
      points.frontDetailTop = paths.frontTopInside.intersectsX(points.ccfTop.x - detailHalf)[0]
    } else {
      store.flag.warn({
        msg: 'katherine:frontDetailWarn',
      })
      points.frontDetailTop = points.frontSideTop
    }
    points.frontDetailBottom = paths.frontBottom.intersectsX(points.frontDetailTop.x)[0]
    paths.frontDetail = new Path()
      .move(points.frontDetailTop)
      .line(points.frontDetailBottom)
      .addClass('mark help')
      .addText('katherine:frontDetail.t', 'right mark')

    if (expand) {
      paths.centerFront.addClass('mark help')

      macro('mirror', {
        mirror: [paths.centerFront.start(), paths.centerFront.end()],
        clone: true,
        paths: [
          'frontBinding',
          'frontBottom',
          'frontDetail',
          'frontSideBottom',
          'frontSideFlared',
          'frontSideTop',
          'frontTopInside',
          'frontWaist',
        ],
        points: ['frontSideTop', 'frontBottomSideSplit'],
      })
      paths.frontTop = paths.mirroredFrontTopInside.reverse().join(paths.frontTopInside)
      paths.mirroredFrontWaist.setText('')
      paths.mirroredFrontBinding.setText('')
    } else {
      paths.frontTop = paths.frontTopInside
    }
    paths.centerFront.addText('katherine:centerFront', 'center mark')

    macro('hd', {
      id: 'flare',
      from: points.frontBottomSideRotated,
      to: points.ccfSideBottom,
      y: points.ccfSideBottom.y,
    })
    macro('vd', {
      id: 'fbsr',
      from: points.ccfSideBottom,
      to: points.frontBottomSideRotated,
      x: points.frontBottomSideRotated.x,
    })
    macro('vd', {
      id: 'cf',
      to: points.cfBottom,
      from: points.ccfTop,
      x: points.ccfTop.x + po,
    })
    macro('vd', {
      id: 'ftc',
      to: points.frontSideTop,
      from: points.ccfTop,
      x: points.frontSideTop.x - po,
    })

    macro('vd', {
      id: 'fst',
      to: points.frontSideTop,
      from: points.ccfSideBottom,
      x: points.frontSideTop.x - po,
    })

    macro('hd', {
      id: 'ft',
      from: expand ? points.mirroredFrontSideTop : points.frontSideTop,
      to: points.ccfTop,
      y: points.ccfTop.y - po,
    })
    macro('hd', {
      id: 'fb',
      to: expand ? points.mirroredFrontBottomSideSplit : points.cfBottom,
      from: expand ? points.frontBottomSideSplit : points.frontBottomSideSplit,
      y: points.cfBottom.y + po,
    })

    if (sa) {
      const hem = store.get('sarah.hem')
      paths.frontBottomHemFold = (
        expand ? paths.frontBottom.join(paths.mirroredFrontBottom.reverse()) : paths.frontBottom
      )
        .offset(hem)
        .addClass('help')
      paths.sa = macro('sa', {
        paths: [
          'frontSideTop',
          'frontSideFlared',
          { p: 'frontBottom', offset: hem + sa },
          ...(expand
            ? [
                { p: paths.mirroredFrontBottom.reverse(), offset: hem + sa },
                paths.mirroredFrontSideFlared.reverse(),
                paths.mirroredFrontSideTop.reverse(),
                null,
              ]
            : [null]),
        ],
      })
    }

    macro(expand ? 'grainline' : 'cutOnFold', {
      from: points.cfTop,
      to: points.cfBottom,
      grainline: true,
      offset: -po,
    })

    const titleShift = points.title.dx(points.cfBottom) / 2

    points.title = points.title.shift(0, titleShift)
    points.logo = points.logo.shift(0, titleShift)
    snippets.logo = new Snippet('logo', points.logo)

    macro('title', {
      at: points.title,
      nr: 1,
      title: 'front',
      align: 'center',
      scale: 0.8,
      rotation: 90,
    })

    store.cutlist.addCut({ cut: 1, onFold: !expand })

    if (!paperless && complete) {
      points.miniscale = points.miniscale.shift(0, titleShift)
      macro('miniscale', { at: points.miniscale })
    }

    return part
  },
}
