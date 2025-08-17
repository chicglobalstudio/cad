import { base as galeBase, back as galeBack, front as galeFront } from '@freesewing/gale'
import { pctBasedOn, cbqc } from '@freesewing/core'

export function pctWaistline() {
  return {
    toAbs: (val, { measurements }, mergeOptions) => {
      return (
        val *
        (measurements.waist + mergeOptions.waistDrop * (measurements.hips - measurements.waist))
      )
    },
    fromAbs: (val, { measurements }, mergeOptions) => {
      return (
        Math.round(
          (10000 * val) /
            (measurements.waist + mergeOptions.waistDrop * (measurements.hips - measurements.waist))
        ) / 10000
      )
    },
  }
}

export function pctWaistlineSeatDiff() {
  return {
    toAbs: (val, { measurements }, mergeOptions) => {
      return (
        val *
        (measurements.waist +
          mergeOptions.waistDrop * (measurements.hips - measurements.waist) -
          measurements.seat)
      )
    },
    fromAbs: (val, { measurements }, mergeOptions) => {
      return (
        Math.round(
          (10000 * val) /
            (measurements.waist +
              mergeOptions.waistDrop * (measurements.hips - measurements.waist) -
              measurements.seat)
        ) / 10000
      )
    },
  }
}

export function pctWaistlineToSeat() {
  return {
    toAbs: (val, { measurements }, mergeOptions) => {
      return val * (measurements.waistToSeat - mergeOptions.waistDrop * measurements.waistToHips)
    },
    fromAbs: (val, { measurements }, mergeOptions) => {
      return (
        Math.round(
          (10000 * val) /
            (measurements.waistToSeat - mergeOptions.waistDrop * measurements.waistToHips)
        ) / 10000
      )
    },
  }
}

const cbRotations = ['cbTop', 'cbTopCp', 'cbwBottom', 'cbwbCp', 'bidLCp', 'backInsideDartLeft']

const sbRotations = ['backOutsideDartRight', 'bodRCp', 'sbtCp', 'sbTop', 'sbwBottom', 'sbwbCp']

const insideDartRotations = ['backInsideDartRight', 'bidRCp', 'bodLCp', 'backOutsideDartLeft']

const outsideDartRotations = [
  'backOutsideDartRight',
  'bodRCp',
  'sbtCp',
  'sbTop',
  'sbwBottom',
  'sbwbCp',
]

const fRotations = ['sfTop', 'sftCp', 'sfwbCp', 'sfwBottom', 'frontDartLeft', 'fdlCp']

export const base = {
  from: galeBase,
  name: 'bowie.base',
  hide: { from: true },
  options: {
    cutFrontOnFold: {
      bool: true,
      menu: 'style',
    },
    waistbandWidth: {
      pct: 75,
      min: 25,
      max: 100,
      ...pctWaistlineToSeat(),
      menu: 'style',
    },
    extraWaistEase: {
      pct: -5,
      min: -20,
      max: 20,
      ...pctWaistline(),
      menu: 'fit',
    },
    closeDarts: {
      bool: true,
      menu: 'fit',
    },
    debug: {
      bool: true,
      menu: 'advanced',
    },
    length: { pct: 50, min: 25, max: 100, ...pctBasedOn('waistToFloor'), menu: 'style' },
    godetRadius: { pct: 100, min: 25, max: 100, menu: 'style' },
  },
  draft: ({ part, store, points, Point, options, paths, Path, log, units, expand }) => {
    if (!expand) {
      store.flag.preset('expandIsOff')
    } else {
      store.flag.preset('expandIsOn')
    }
    store.flag.note({
      msg: `bowie:waistbandElasticLength`,
      replace: { length: units(store.get('sarah.waistlineEased')) },
    })

    const debug = options.debug
    const waistToSeat = store.get('sarah.waistToSeat')
    const waistbandWidth = waistToSeat * options.waistbandWidth
    store.set('bowie.waistbandWidth', waistbandWidth)
    points.cbwbr = points.cbTop.shiftTowardsA(points.sbTop, waistbandWidth, -90)
    points.sbwbr = points.sbTop.shiftTowardsA(points.cbTop, waistbandWidth, 90)

    paths.centerBack = new Path().move(points.cbTop).line(points.cbBottom).hide()

    paths.sideBack = new Path()
      .move(points.sideBottom)
      .line(points.sideSeat)
      .curve(points.sshBCp, points.sshBCp, points.sshCpC)
      .curve(points.sshTCp, points.sshTCp, points.sbTop)
      .hide()

    // calculate back waistband bottom points
    points.cbwBottom = paths.centerBack.intersectsBeam(points.cbwbr, points.sbwbr)[0]

    points.sbwBottom = paths.sideBack.intersectsBeam(points.cbwbr, points.sbwbr)[0]
    points.cbwbCp = points.cbwBottom.shift(0, (points.cbwBottom.dist(points.sbwBottom) / 2) * cbqc)
    points.sbwbCp = points.sbwBottom.shiftTowardsA(
      points.sshCpC,
      (points.cbwBottom.dist(points.sbwBottom) / 2) * cbqc,
      90
    )
    paths.backWaistbandBottom = new Path()
      .move(points.sbwBottom)
      .curve(points.sbwbCp, points.cbwbCp, points.cbwBottom)
      .hide()
    points.sbBottom = points.cbBottom.shiftFractionTowards(points.sideBottom, 1 / 3)
    points.bsTop = paths.backWaistbandBottom.intersectsX(points.sbBottom.x)[0]

    // verify waistband width is okay
    paths.backTop = new Path()
      .move(points.sbTop)
      .curve(points.sbtCp, points.bodRCp, points.backOutsideDartRight)
      .line(points.backOutsideDartBottom)
      .line(points.backOutsideDartLeft)
      .curve(points.bodLCp, points.bidRCp, points.backInsideDartRight)
      .line(points.backInsideDartBottom)
      .line(points.backInsideDartLeft)
      .curve(points.bidLCp, points.cbTopCp, points.cbTop)
      .hide()

    store.set('bowie.backRadius', points.bsTop.dist(points.sbBottom) * options.godetRadius)

    if (paths.backTop.intersects(paths.backWaistbandBottom).length > 1)
      log.error('bottom of back waistband above bottom of both darts')

    // calculate front waistband bottom points

    paths.centerFront = new Path().move(points.cfBottom).line(points.cfTop).hide()

    paths.sideFront = new Path()
      .move(points.sfTop)
      .curve(points.sfhTCp, points.sfhTCp, points.sfhCpC)
      .curve(points.sfhBCp, points.sfhBCp, points.sideSeat)
      .line(points.sideBottom)
      .hide()

    points.cfwbr = points.cfTop.shiftTowardsA(points.sfTop, waistbandWidth, 90)
    points.sfwbr = points.sfTop.shiftTowardsA(points.cfTop, waistbandWidth, -90)

    points.sfwBottom = paths.sideFront.intersectsBeam(points.cfwbr, points.sfwbr)[0]
    points.cfwBottom = paths.centerFront.intersectsBeam(points.cfwbr, points.sfwbr)[0]
    points.cfwbCp = points.cfwBottom.shift(
      180,
      (points.cfwBottom.dist(points.sfwBottom) / 2) * cbqc
    )
    points.sfwbCp = points.sfwBottom.shiftTowardsA(
      points.sfhTCp,
      (points.cfwBottom.dist(points.sfwBottom) / 2) * cbqc,
      -90
    )
    paths.frontWaistbandBottom = new Path()
      .move(points.cfwBottom)
      .curve(points.cfwbCp, points.sfwbCp, points.sfwBottom)
      .hide()

    paths.frontTop = new Path()
      .move(points.cfTop)
      .curve(points.cftCp, points.fdrCp, points.frontDartRight)
      .line(points.frontDartBottom)
      .line(points.frontDartLeft)
      .curve(points.fdlCp, points.sftCp, points.sfTop)
      .hide()

    // verify waistband width is okay
    if (paths.frontTop.intersects(paths.frontWaistbandBottom).length > 1)
      log.error('bottom of front waistband above bottom of dart')

    points.sfBottom = points.cfBottom.shiftFractionTowards(points.sideBottom, 1 / 3)
    points.fsTop = paths.frontWaistbandBottom.intersectsX(points.sfBottom.x)[0]
    store.set('bowie.frontRadius', points.fsTop.dist(points.sfBottom) * options.godetRadius)
    const [ffWaistband, fsWaistband] = paths.frontWaistbandBottom.split(points.fsTop)
    paths.ffWaistband = ffWaistband.hide()
    paths.fsWaistband = fsWaistband.hide()

    const [frontSideTop, sideFrontBottom] = paths.sideFront.split(points.sfwBottom)
    paths.sideFrontTop = frontSideTop.hide()
    paths.sideFrontBottom = sideFrontBottom.hide()

    const [sideBack, sideBackWaistband] = paths.sideBack.split(points.sbwBottom)
    store.set('bowie.sideRadius', sideBack.length() * options.godetRadius)
    paths.sideBack = sideBack.hide()
    paths.sideBackWaistband = sideBackWaistband.hide()

    if (options.closeDarts) {
      // back outside darts
      const sbAngle =
        points.backOutsideDartBottom.angle(points.backOutsideDartLeft) -
        points.backOutsideDartBottom.angle(points.backOutsideDartRight)
      for (const pid of outsideDartRotations) {
        points[`${pid}Closed`] = points[pid].rotate(sbAngle, points.backOutsideDartBottom)
      }
      paths.sideBackWaistbandClosed = paths.sideBackWaistband
        .rotate(sbAngle, points.backOutsideDartBottom)
        .hide()

      // bask inside darts
      const cbAngle =
        points.backInsideDartBottom.angle(points.backInsideDartLeft) -
        points.backInsideDartBottom.angle(points.backInsideDartRight)
      for (const pid of insideDartRotations) {
        points[`${pid}Closed`] = points[pid].rotate(cbAngle, points.backInsideDartBottom)
      }
      for (const pid of outsideDartRotations) {
        points[`${pid}Closed`] = points[`${pid}Closed`].rotate(cbAngle, points.backInsideDartBottom)
      }

      paths.sideBackWaistbandClosed = paths.sideBackWaistbandClosed
        .rotate(cbAngle, points.backInsideDartBottom)
        .hide()

      const [backSideWaistband, backBackWaistband] = paths.backWaistbandBottom.split(points.bsTop)
      paths.backBackWaistband = backBackWaistband.hide()
      paths.backSideWaistband = backSideWaistband.hide()

      const fAngle =
        points.frontDartBottom.angle(points.frontDartRight) -
        points.frontDartBottom.angle(points.frontDartLeft)
      for (const pid of fRotations) {
        points[`${pid}Closed`] = points[pid].rotate(fAngle, points.frontDartBottom)
      }
      paths.sideFrontTopClosed = paths.sideFrontTop
        .rotate(fAngle, points.frontDartBottom, true)
        .hide()
    }

    return part
  },
}
