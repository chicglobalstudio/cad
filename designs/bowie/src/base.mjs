import { base as sarahBase } from '@freesewing/sarah'
import { pctWaistline, pctWaistlineToSeat, pctWaistlineToFloor } from '@freesewing/sarah'
import { pctBasedOn, cbqc } from '@freesewing/core'
import { godet } from '@freesewing/library'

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
  from: sarahBase,
  name: 'bowie.base',
  hide: { from: true },
  options: {
    lined: {
      bool: false,
      menu: 'fit',
    },
    topSeamAllowance: {
      pct: 100,
      min: 100,
      max: 500,
      menu: (settings) => (settings?.sa ? 'style' : null),
      fromAbs: function (mm, settings) {
        return mm / (settings.sa ? settings.sa : 10)
      },
      toAbs: function (pct, settings) {
        return pct * (settings.sa ? settings.sa : 10)
      },
    },
    centerFrontSeam: {
      bool: false,
      menu: false,
    },
    centerBackSeam: {
      bool: false,
      menu: false,
    },
    waistbandWidth: {
      pct: 75,
      min: 25,
      max: 200,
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
    ...godet.options,
    showGodetDimensions: {
      bool: false,
      menu: (settings) => (settings?.complete ? 'advanced' : null),
    },
    length: { pct: 50, min: 25, max: 100, ...pctWaistlineToFloor(), menu: 'style' },
    godetRadius: { pct: 100, min: 25, max: 100, menu: 'style' },
    hem: {
      pct: 100,
      min: 100,
      max: 900,
      fromAbs: function (mm, settings) {
        return mm / (settings.sa ? settings.sa : 10)
      },
      toAbs: function (pct, settings) {
        return pct * (settings.sa ? settings.sa : 10)
      },
      menu: (settings) => (settings?.sa ? 'style' : null),
    },
  },
  draft: ({ part, store, points, options, paths, Path, log, units, expand, sa }) => {
    if (!expand) {
      store.flag.preset('expandIsOff')
    } else {
      store.flag.preset('expandIsOn')
    }
    store.flag.note({
      msg: `bowie:waistbandElasticLength`,
      replace: { length: units(store.get('sarah.waistlineEased')) },
    })
    const glist = ['backGodet', 'frontGodet', 'sideGodet']
    const ghem = store.get('sarah.hem')
    for (const g of glist) {
      store.set(`bowie.${g}.hem`, ghem)
      store.set(`bowie.${g}.cutlist`, [
        { cut: 2, onFold: !expand, from: 'contrast' },
        ...(options.lined ? [{ cut: 2, onFold: !expand, from: 'lining' }] : []),
      ])
      console.log(store.get(`bowie.${g}.cutlist`))
    }

    store.set('bowie.backGodet.title', { title: 'backGodet', nr: 8 })
    store.set('bowie.frontGodet.title', { title: 'frontGodet', nr: 4 })
    store.set('bowie.sideGodet.title', { title: 'sideGodet', nr: 6 })

    store.set('bowie.topSA', sa * options.topSeamAllowance)
    const waistToSeat = store.get('sarah.waistToSeat')
    const waistbandWidth = waistToSeat * options.waistbandWidth
    store.set('bowie.waistbandWidth', waistbandWidth)

    points.cbwbr = points.cbTop.shift(points.cbTop.angle(points.sbTop) - 90, waistbandWidth)
    points.sbwbr = points.sbTop.shift(points.sbTop.angle(points.cbTop) + 90, waistbandWidth)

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
    points.sbwbCp = points.sbwBottom.shift(
      points.sbwBottom.angle(points.sshCpC) + 90,
      (points.cbwBottom.dist(points.sbwBottom) / 2) * cbqc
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

    store.set('bowie.backGodet.radius', points.bsTop.dist(points.sbBottom) * options.godetRadius)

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

    points.cfwbr = points.cfTop.shift(points.cfTop.angle(points.sfTop) + 90, waistbandWidth)
    points.sfwbr = points.sfTop.shift(points.sfTop.angle(points.cfTop) + -90, waistbandWidth)

    points.sfwBottom = paths.sideFront.intersectsBeam(points.cfwbr, points.sfwbr)[0]
    points.cfwBottom = paths.centerFront.intersectsBeam(points.cfwbr, points.sfwbr)[0]
    points.cfwbCp = points.cfwBottom.shift(
      180,
      (points.cfwBottom.dist(points.sfwBottom) / 2) * cbqc
    )
    points.sfwbCp = points.sfwBottom.shift(
      points.sfwBottom.angle(points.sfhTCp) + -90,
      (points.cfwBottom.dist(points.sfwBottom) / 2) * cbqc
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

    store.set('bowie.frontGodet.radius', points.fsTop.dist(points.sfBottom) * options.godetRadius)
    const [frontFrontWaistband, frontSideWaistband] = paths.frontWaistbandBottom.split(points.fsTop)
    paths.frontFrontWaistband = frontFrontWaistband.hide()
    paths.frontSideWaistband = frontSideWaistband.hide()

    const [frontSideTop, frontSideBottom] = paths.sideFront.split(points.sfwBottom)
    paths.frontSideTop = frontSideTop.hide()
    paths.frontSideBottom = frontSideBottom.hide()

    const [sideBack, sideBackWaistband] = paths.sideBack.split(points.sbwBottom)
    store.set('bowie.sideRadius', sideBack.length() * options.godetRadius)
    store.set('bowie.sideGodet.radius', sideBack.length() * options.godetRadius)
    paths.sideBack = sideBack.hide()
    paths.sideBackWaistband = sideBackWaistband.hide()

    const [backSideWaistband, backBackWaistband] = paths.backWaistbandBottom.split(points.bsTop)
    paths.backBackWaistband = backBackWaistband.hide()
    paths.backSideWaistband = backSideWaistband.hide()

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

      // back inside darts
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

      const fAngle =
        points.frontDartBottom.angle(points.frontDartRight) -
        points.frontDartBottom.angle(points.frontDartLeft)
      for (const pid of fRotations) {
        points[`${pid}Closed`] = points[pid].rotate(fAngle, points.frontDartBottom)
      }
      paths.frontSideTopClosed = paths.frontSideTop
        .rotate(fAngle, points.frontDartBottom, true)
        .hide()
    }

    return part
  },
}
