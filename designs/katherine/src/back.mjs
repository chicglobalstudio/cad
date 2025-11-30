import { back as sarahBack, pctWaistlineToSeat } from '@freesewing/sarah'
import { cbqc } from '@freesewing/core'
import { base } from './base.mjs'

export const back = {
  from: sarahBack,
  name: 'katherine.back',
  hide: { from: true },
  after: [base],
  measurements: ['waist'],
  options: {
    backDartLength: {
      pct: 68,
      min: 50,
      max: 75,
      ...pctWaistlineToSeat(),
      menu: 'advanced',
    },
    backWidth: {
      pct: 33,
      min: 5,
      max: 75,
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
    extraBackWidth: {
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
      menu: 'fit',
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
    for (let key of Object.keys(paths)) {
      paths[key].hide()
    }

    macro('rmtitle')
    macro('rmminiscale')
    macro('rmad')
    delete snippets.logo

    const po = options.paperlessOffset

    const extraBack = absoluteOptions.extraBackWidth
    const backDartWidth = absoluteOptions.waistEaseBack
    const backDartHalf = backDartWidth / 2
    const backDartLength = absoluteOptions.backDartLength

    const theta = ((points.sbTop.angle(points.cbTop) - 90) * Math.PI) / 180
    const backWidth = absoluteOptions.backWidth
    const bdc = (backWidth - Math.cos(theta) / backDartLength) / Math.sin(theta)

    points.backDartCenter = points.cbTop.shiftTowards(points.sbTop, bdc)
    points.backDartBottom = points.backDartCenter.shift(
      points.backDartCenter.angle(points.cbTop) + 90,
      backDartLength
    )

    points.backDartRight = points.backDartCenter.shiftTowards(points.cbTop, backDartHalf)
    points.backDartLeft = points.backDartCenter.shiftTowards(points.sbTop, backDartHalf)

    points.backBottomSide = new Point(points.backDartBottom.x, points.cbBottom.y)

    const phi =
      points.backDartBottom.angle(points.backDartLeft) -
      points.backDartBottom.angle(points.backDartRight)

    points.backBottomSideRotated = points.backBottomSide.rotate(phi, points.backDartBottom)
    points.cbBottomCp = points.cbBottom.shiftFractionTowards(points.sideBottom, cbqc)

    points.ccbTop = points.cbTop.shift(90, absoluteOptions.sideRise)

    points.cbTopS = points.cbTop.shift(180, extraBack / 2)
    points.ccbTopS = points.ccbTop.shift(180, extraBack / 2)
    points.cbBottomS = points.cbBottom.shift(180, extraBack / 2)
    paths.centerBack = new Path().move(points.ccbTopS).line(points.cbBottomS)

    paths.sideBackRotated = paths.sideBack.rotate(phi, points.backDartBottom).hide()
    points.sideBackRTop = paths.sideBackRotated.intersects(paths.sideBack)[0]

    const cSideLoc =
      ((measurements.waist + options.sideRise * (measurements.underbust - measurements.waist)) /
        4) *
      (1 + options.corseletTopEase / 2)

    points.cbSideTop = points.cbTop.translate(cSideLoc, -absoluteOptions.sideRise)

    paths.corseletBackTopFull = new Path().move(points.cbSideTop).line(points.ccbTopS).hide()

    points.csbWaist = paths.sideBack.intersectsY(points.sbWaist.y)[0].shift(0, backDartWidth)
    points.sshTCpR = points.sshTCp.rotate(phi, points.backDartBottom)
    points.sshCpCR = points.sshCpC.rotate(phi, points.backDartBottom)
    points.sshBCpR = points.sshBCp.rotate(phi, points.backDartBottom)
    points.sideSeatR = points.sideSeat.rotate(phi, points.backDartBottom)

    points.sideBottomR = points.sideBottom.rotate(phi, points.backDartBottom)

    points.ccbBottom = points.cbTop.shift(-90, absoluteOptions.corseletFrontDrop)

    paths.sideBack = new Path()
      .move(points.cbSideTop)
      .line(points.csbWaist)
      ._curve(points.sshTCpR, points.sideBackRTop)
      .join(paths.sideBackRotated.split(points.sideBackRTop)[0].reverse())
      .hide()

    points.bottomCp = points.sideBottomR.shiftFractionTowards(points.sideBottom, cbqc)
    points.ccbSideBottom = new Point(points.backDartBottom.x, points.ccbBottom.y)

    paths.backBottomFull = new Path()
      .move(points.sideBottomR)
      .curve(points.bottomCp, points.cbBottomCp, points.cbBottom)
      .line(points.cbBottomS)
      .hide()
    points.backBottomSideSplit = paths.backBottomFull.intersectsBeam(
      points.backBottomSideRotated,
      points.ccbSideBottom
    )[0]

    const [side, front] = paths.backBottomFull.split(points.backBottomSideSplit)
    paths.backPanelBottom = side.hide()
    paths.backBottom = front.reverse()

    paths.backSideFlared = new Path().move(points.backBottomSideRotated).line(points.ccbSideBottom)

    points.backSideTop = paths.corseletBackTopFull.intersectsX(points.ccbSideBottom.x)[0]
    paths.backSideTop = new Path().move(points.ccbSideBottom).line(points.backSideTop)

    const [outside, inside] = paths.corseletBackTopFull.split(points.backSideTop)
    paths.backTopInside = inside
    paths.backTopOutside = outside.hide()

    paths.backWaistFull = new Path()
      .move(paths.sideBack.intersectsY(points.cbTop.y)[0])
      .line(points.cbTopS)
      .addClass('note help')
      .addText('katherine:waist', 'text-sm note')
      .hide()

    paths.backWaist = paths.backWaistFull
      .split(paths.backWaistFull.intersects(paths.backSideTop)[0])[1]
      .addClass('note help')
      .addText('katherine:waist', 'text-sm note')

    if (expand) {
      paths.centerBack.addClass('mark help')
      paths.backTopInside.hide()
      macro('mirror', {
        mirror: [paths.centerBack.start(), paths.centerBack.end()],
        clone: true,
        paths: [
          'backTopInside',
          'backSideTop',
          'backSideBottom',
          'backSideFlared',
          'backBottom',
          'backDetail',
          'backWaist',
        ],
        points: ['backSideTop', 'backBottomSideSplit'],
      })
      paths.backWaist = paths.backWaist
        .join(paths.mirroredBackWaist.reverse())
        .reverse()
        .addClass('note help')
        .addText('katherine:waist', 'text-sm note')
      paths.mirroredBackWaist.hide()
      paths.mirroredBackSideTop = paths.mirroredBackSideTop.reverse()
      paths.mirroredBackSideFlared = paths.mirroredBackSideFlared.reverse()
      paths.mirroredBackBottom = paths.mirroredBackBottom.reverse()
      paths.backTop = paths.backTopInside.hide().join(paths.mirroredBackTopInside.reverse())
      paths.backBottom = paths.mirroredBackBottom.hide().join(paths.backBottom)
    } else {
      paths.backTop = paths.backTopInside
    }

    paths.centerBack.addText('katherine:centerBack', 'center mark')

    if (sa) {
      const hem = store.get('sarah.hem')
      paths.backBottomHemFold = paths.backBottom.offset(hem).addClass('help')
      paths.topHem = macro('hem', {
        path1: 'backSideTop',
        path2: expand ? 'mirroredBackSideTop' : 'centerBack',
        hemWidth: hem,
        offset2: expand ? null : 0,
      }).hide()
      paths.sa = macro('sa', {
        paths: [
          { p: 'backBottom', offset: hem + sa },
          'backSideFlared',
          'backSideTop',
          { p: 'topHem', offset: 0 },
          ...(expand ? [paths.mirroredBackSideTop, paths.mirroredBackSideFlared] : [null]),
        ],
      })
    }

    macro('hd', {
      id: 'flare',
      from: points.ccbSideBottom,
      to: points.backBottomSideRotated,
      y: points.ccbSideBottom.y,
    })
    macro('vd', {
      id: 'bbsr',
      from: points.backBottomSideRotated,
      to: points.ccbSideBottom,
      x: points.backBottomSideRotated.x,
    })
    macro('vd', {
      id: 'cb',
      to: points.ccbTopS,
      from: points.cbBottom,
      x: points.ccbTop.x - po,
    })
    macro('vd', {
      id: 'bst',
      to: points.ccbSideBottom,
      from: points.backSideTop,
      x: points.backSideTop.x + po,
    })
    macro('hd', {
      id: 'bt',
      from: expand ? points.mirroredBackSideTop : points.ccbTopS,
      to: points.backSideTop,
      y: points.ccbTop.y - po,
    })
    macro('hd', {
      id: 'bb',
      from: expand ? points.mirroredBackBottomSideSplit : points.cbBottomS,
      to: points.backBottomSideRotated,
      y: points.cbBottom.y + po,
    })

    macro(expand ? 'grainline' : 'cutOnFold', {
      to: points.cbTopS,
      from: points.cbBottomS,
      grainline: true,
      offset: -po,
    })

    const titleShift = points.title.dx(points.cbBottom) / 2

    points.title = points.title.shift(0, titleShift)
    points.logo = points.logo.shift(0, titleShift)
    snippets.logo = new Snippet('logo', points.logo)

    macro('title', {
      at: points.title,
      nr: 5,
      title: 'back',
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
