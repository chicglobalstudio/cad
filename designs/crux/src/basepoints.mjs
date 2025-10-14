import { cbqc, pctBasedOn } from '@freesewing/core'
import { frontpoints as corneliusFrontpoints } from '@freesewing/cornelius'

import { pathsInsidePath, pocketPresets, createPocketOpening } from './shared.mjs'
import { rotateDistanceForP3, rotateDistanceForP4, addDartToCurve } from './backutils.mjs'
import { MarkdownSourceCode } from '@eslint/markdown'
import { options } from '../../penelope/src/shape.mjs'

export const basepoints = {
  name: 'crux.basepoints',
  from: corneliusFrontpoints,
  hide: {
    self: true,
    from: true,
    inherited: true,
  },
  measurements: [
    'waist',
    'waistBack',
    'hips',
    'inseam',
    'seat',
    'seatBack',
    'waistToKnee',
    'waistToHips',
    'waistToSeat',
    'waistToFloor',
    'knee',
    'heel',
  ],
  options: {
    curvedDarts: { bool: true, menu: 'style' },
    curvedDartControlAngle: 2,
    curvedDartTopControlOffset: 0.2,
    curvedDartBottomControlOffset: 0.4,
    bandBelowKnee: 0.25,
    pctZtoR: 0.35,
    pctRtoZin: 0.75,
    pctRtoZup: 0.25,
    // pctRtoKin: 0.75,
    pctRtoKin: { pct: 200, min: 0, max: 200, menu: 'advanced' },
    // pctRtoKdown: 0.25,
    pctRtoKdown: { pct: 50, min: 0, max: 50, menu: 'advanced' },
    // pctKtoRout: 0.15,
    pctKtoRout: { pct: 8, min: 0, max: 50, menu: 'advanced' },
    // pctKtoRup: 0.25,
    pctKtoRup: { pct: 20, min: 0, max: 50, menu: 'advanced' },
    pctKtoH: 0.7,

    pctAtoT: 0.22,

    flyWidth: { pct: 3.8, min: 2, max: 6, ...pctBasedOn('waist'), menu: 'advanced' },
    // pctAtoO: 0.5,
    // pctAtoC: 0.25,
    // pctUtoA: 0.25,
    // pctJtoA: 0.25,
    // pctSeatAdjustment: 0.5,
    ventLength: 0.7,
    // fullness: { pct: 0, min: 0, max: 55, menu: 'fit' },
    // waistbandBelowWaist: { pct: 50, min: 0, max: 100, ...pctBasedOn('waistToHips'), menu: 'style' },
    waistbandBelowWaist: 0,
    waistbandLower: { pct: 80, min: 0, max: 100, ...pctBasedOn('waistToHips'), menu: 'style' },
    hipsShift: { pct: 0, min: -10, max: 10, ...pctBasedOn('hips'), menu: 'fit' },
    waistReduction: 0.01,
    waistBandWidth: { pct: 5, min: 1, max: 10, ...pctBasedOn('waistToFloor'), menu: 'style' },
    waistbandType: {
      dflt: 'standard',
      list: ['standard', 'elastic', 'ribknit'],
      menu: 'style',
    },
    legLength: { dflt: 'long', list: ['long', 'capris', 'shorts', 'custom'], menu: 'style' },
    legLengthCustom: {
      pct: 95,
      min: 40,
      max: 100,
      ...pctBasedOn('waistToFloor'),
      menu: (settings, mergedOptions) => (mergedOptions.legLength === 'custom' ? 'style' : false),
    },
    articulatedKnee: {
      bool: true,
      menu: (settings, mergedOptions) =>
        mergedOptions.legLength === 'shorts'
          ? false
          : (mergedOptions.legLength === 'custom' &&
                settings.measurements.waistToKnee /
                  (settings.measurements.waistToFloor * mergedOptions.legLengthCustom)) < 0.9
            ? 'style'
            : false,
    },
    articulatedKneeSize: 0.125,
    articulatedKneeDartSize: 0.026,
    articulatedKneeAngle: 70,

    gussetDepth: { pct: 20, min: 5, max: 25, menu: 'fit' },
    gussetWidthFront: { pct: 25, min: 20, max: 50, menu: 'fit' },
    gussetWidthBack: { pct: 15, min: 5, max: 20, menu: 'fit' },
    frontPocketCargo: {
      bool: false,
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketInside ? false : 'style.frontpocket',
    },
    frontPocketCargoWidth: {
      pct: 2,
      min: 0.3,
      max: 5,
      ...pctBasedOn('waistToFloor'),
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketCargo ? 'style.frontpocket' : false,
    },
    frontPocketInside: {
      bool: false,
      menu: 'style.frontpocket',
    },
    frontPocketType: {
      dflt: 'standard',
      list: ['standard', 'hole', 'square', 'diamond', 'custom'],
      menu: 'style',
    },
    frontPocketWidth: {
      pct: 18,
      min: 5,
      max: 25,
      ...pctBasedOn('waist'),
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'style.frontpocket.custom' : false,
    },
    frontPocketHeight: {
      pct: 55,
      min: 25,
      max: 80,
      ...pctBasedOn('waistToKnee'),
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'style.frontpocket.custom' : false,
    },
    frontPocketCurve: {
      pct: 52,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'style.frontpocket.custom' : false,
    },
    frontPocketOpening: {
      pct: 25,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'style.frontpocket.custom' : false,
    },
    frontPocketOpeningSquareness: {
      pct: 0,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'style.frontpocket.custom' : false,
    },
    frontPocketOpeningAspect: {
      pct: 40,
      min: -100,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'style.frontpocket.custom' : false,
    },
    frontPocketOpeningOffset: {
      pct: 28,
      min: 0,
      max: 100,
      // eslint-disable-next-line no-unused-vars
      menu: (settings, mergedOptions) =>
        mergedOptions.frontPocketType === 'custom' ? 'style.frontpocket.custom' : false,
    },
  },
  draft: ({
    options,
    measurements,
    Point,
    Path,
    points,
    paths,
    store,
    log,
    macro,
    complete,
    utils,
    part,
  }) => {
    // console.log({ m: JSON.parse(JSON.stringify(measurements)) })
    // console.log({ options: JSON.parse(JSON.stringify(options)) })

    const hipsFront = measurements.hips * 0.5 + options.hipsShift * measurements.hips
    const hipsBack = measurements.hips * 0.5 - options.hipsShift * measurements.hips
    const waistToHipsFront = measurements.waist - measurements.waistBack - hipsFront
    const waistToHipsBack = measurements.waistBack - hipsBack
    const legLength =
      options.legLength === 'long'
        ? 0.95
        : options.legLength === 'capris'
          ? 0.7
          : options.legLength === 'shorts'
            ? 0.47
            : options.legLengthCustom

    const waistbandTargetFront = waistToHipsFront * (1 - options.waistbandLower) + hipsFront * 0.5
    const waistbandTargetBack = waistToHipsBack * (1 - options.waistbandLower) + hipsBack * 0.5
    store.set('waistbandTargetFront', waistbandTargetFront)
    store.set('waistbandTargetBack', waistbandTargetBack)
    store.set('hipsFront', hipsFront)
    store.set('hipsBack', hipsBack)
    store.set('legLength', legLength)
    // console.log({
    //   waistbandTargetFront: waistbandTargetFront,
    //   waistbandTargetBack: waistbandTargetBack,
    // })

    // console.log({
    //   wf: measurements.waist - measurements.waistBack,
    //   hif: hipsFront,
    //   hib: hipsBack,
    //   w2h: measurements.waist - measurements.waistBack - hipsBack,
    //   t: waistToHipsFront * (1 - options.waistbandLower) + hipsFront,
    // })

    const inseam = measurements.inseam - (measurements.waistToFloor - measurements.waistToKnee)
    // const waistDown = measurements.waistToHips * options.waistbandBelowWaist
    const waistDown = measurements.waistToHips * options.waistbandLower
    const waistbandToFloor = measurements.waistToFloor - waistDown
    const seatFront = measurements.seat - measurements.seatBack
    store.set('waistDown', waistDown)

    // console.log({ seat: store.get('seat'), seatFront: seatFront })
    points.pE = points.pA.shift(180, seatFront / 4)
    points.pF = points.pA.shift(180, seatFront / 2)
    points.pD = points.pO.shift(180, seatFront / 4)
    points.pH = points.pC.shift(180, seatFront / 4)
    points.pG = points.pO.shift(180, seatFront / 2)

    // points.pE.addCircle(6)
    points.wHips = points.pE.shift(
      90,
      measurements.waistToFloor - measurements.inseam - measurements.waistToHips
    )
    // .addCircle(9)
    // points.wHipsLeft = points.wHips.shift(180, measurements.hips / 8) // .addCircle(6)
    // points.wHipsRight = points.wHips.shift(0, measurements.hips / 8) // .addCircle(6)

    points.newWaistBand = points.wHips.shift(
      90,
      measurements.waistToHips * (1 - options.waistbandLower)
    )

    // points.floorMiddle = points.pD.shift(270, waistbandToFloor) //.addCircle(3)
    points.floorMiddle = points.pD.shift(270, measurements.waistToFloor) //.addCircle(3)
    points.floorSide = points.floorMiddle.shift(0, measurements.heel / 4)
    points.floorIn = points.floorMiddle.shift(180, measurements.heel / 4)

    points.floorSideCpA = points.floorSide
      .shiftFractionTowards(points.pAextraCPj, options.pctJtoA)
      .shift(0, points.pJ.dist(points.pH) * options.fullness)

    let diff = 0
    let iteration = 0
    let pUtemp = points.pU.shift(180, diff)
    let pUcpAtemp
    do {
      pUtemp = pUtemp.shift(180, diff)
      pUcpAtemp = pUtemp.shiftFractionTowards(points.pAextraCPu, options.pctUtoA)
      // console.log('-------------')

      paths.sideSeamFront = new Path()
        .move(points.floorSide)
        .curve(points.floorSideCpA, points.pAextraCPj, points.pAextra)
        .curve(points.pAextraCPu, pUcpAtemp, pUtemp)
        .hide()

      points.frontWaistSide = paths.sideSeamFront.intersectsY(points.newWaistBand.y)[0]
      points.frontWaistCenter = utils.beamIntersectsY(points.pW, points.pZ, points.newWaistBand.y)

      diff = points.frontWaistSide.dist(points.frontWaistCenter) - waistbandTargetFront
      iteration++
      // console.log({ i: iteration, d: diff })
    } while (iteration < 100 && (diff > 0.1 || diff < -0.1))

    points.frontWaistMiddle = new Point(points.pD.x, points.newWaistBand.y)

    paths.sideSeamFront = paths.sideSeamFront.split(points.frontWaistSide)[0].hide()
    const halfInch = store.get('halfInch')
    const waist = store.get('waist')

    const flyWidth = options.flyWidth * measurements.waist
    store.set('flyWidth', flyWidth)

    points.pZcpR = points.pZ.shiftFractionTowards(points.pX, options.pctZtoR)
    points.pRcpZ = points.pR
      .shiftFractionTowards(points.pF, options.pctRtoZin)
      .shiftFractionTowards(points.pZ, options.pctRtoZup)

    let waistAngle = Math.abs(points.pW.angle(points.pD) - points.pW.angle(points.pZ))
    if (waistAngle > 180) {
      waistAngle -= 180
    }

    // paths.waistSeamFront = paths.waistSeam
    paths.waistSeamFront = new Path()
      .move(points.frontWaistSide)
      .line(points.frontWaistCenter)
      .hide()
      .addText('target: ' + waistbandTargetFront, 'note center')

    store.set('waistLengthFront', paths.waistSeamFront.length())

    points.flyTop = points.frontWaistCenter.shift(
      (points.frontWaistCenter.angle(points.pZ) - 270) * 2 + 180,
      flyWidth
    )
    points.flyBottom = points.flyTop.shift(
      points.frontWaistCenter.angle(points.pZ),
      points.frontWaistCenter.dist(points.pZ) - flyWidth
    )

    points.pZcpFB = points.pZ.shift(
      points.frontWaistCenter.angle(points.pZ) - waistAngle,
      flyWidth * cbqc
    )
    points.pFBcpZ = points.flyBottom.shift(
      points.frontWaistCenter.angle(points.pZ),
      flyWidth * cbqc
    )

    paths.fly = new Path()
      .move(points.frontWaistCenter)
      .line(points.flyTop)
      .line(points.flyBottom)
      .curve(points.pFBcpZ, points.pZcpFB, points.pZ)
      .hide()

    paths.flyFold = new Path().move(points.frontWaistCenter).line(points.pZ).hide()

    store.set('flyLength', paths.flyFold.length())

    paths.crotchSeamFront = new Path()
      .move(points.pZ)
      .curve(points.pZcpR, points.pRcpZ, points.pR)
      .hide()

    // macro('pd',{d:10,path:paths.crotchSeamFront,force:true})

    points.pRcpK = points.pR
      .shiftFractionTowards(points.pF, options.pctRtoKin)
      .shiftFractionTowards(points.pK, options.pctRtoKdown)
    points.pKcpR = points.pK
      .shiftFractionTowards(points.pH, -1 * (options.pctKtoRout + options.fullness))
      .shiftFractionTowards(points.pR, options.pctKtoRup)
    points.floorInCpR = points.floorIn
      .shiftFractionTowards(points.pH, -1 * (options.pctKtoRout + options.fullness))
      .shiftFractionTowards(points.pR, options.pctKtoRup)

    paths.insideSeamFront = new Path()
      .move(points.pR)
      .curve(points.pRcpK, points.floorInCpR, points.floorIn)
      .hide()
    store.set('insideSeamFront', paths.insideSeamFront.length())
    // points.hemIn = paths.insideSeamFront.shiftAlong(waistToFloor * options.legLength)
    // paths.insideSeamFront = paths.insideSeamFront.split(points)
    // points.hemInCpR = points.hemIn
    // .shiftFractionTowards(points.pH, -1 * (options.pctKtoRout + options.fullness))
    // .shiftFractionTowards(points.pR, options.pctKtoRup)
    // paths.insideSeamFront = new Path()
    // .move(points.pR)
    // .curve(points.pRcpK, points.hemInCpR, points.hemIn)
    // .hide()

    paths.insideSeamFrontTemp = paths.insideSeamFront.clone().unhide().setClass('lining').hide() // ExtraLine

    const sideSeamShiftUp = (store.get('insideSeamFront') - measurements.inseam) * 0.7

    paths.sideSeamFrontTemp = paths.sideSeamFront.clone().unhide().setClass('lining')
    macro('transform', {
      transform: 'translate',
      x: 0,
      y: sideSeamShiftUp * -1,
      clone: false,
      paths: ['sideSeamFrontTemp'],
    })
    points.frontWaistCenterTemp = paths.sideSeamFrontTemp.end()
    paths.waistSeamFrontTemp = new Path()
      .move(points.frontWaistCenter)
      .curve(
        points.frontWaistCenter.shiftFractionTowards(points.frontWaistSide, 0.8),
        points.frontWaistCenterTemp,
        points.frontWaistCenterTemp
      )
      .addClass('lining')

    diff = paths.waistSeamFrontTemp.length() - waistbandTargetFront
    iteration = 0
    const angleSide = points.floorSide.angle(points.frontWaistCenterTemp)
    do {
      // console.log({
      //   iteration: iteration,
      //   d: diff,
      // })
      const angleSide = points.floorSide.angle(points.frontWaistCenterTemp)
      points.frontWaistCenterTemp = points.frontWaistCenterTemp.shift(angleSide + 90, diff)
      paths.waistSeamFrontTemp = new Path()
        .move(points.frontWaistCenter)
        .curve(
          points.frontWaistCenter.shiftFractionTowards(points.frontWaistSide, 0.8),
          points.frontWaistCenterTemp,
          points.frontWaistCenterTemp
        )
        .addClass('lining')
        .hide()

      diff = paths.waistSeamFrontTemp.length() - waistbandTargetFront
      iteration++
      // console.log({
      //   iteration: iteration,
      //   d: diff,
      // })
    } while (iteration < 100 && (diff > 0.1 || diff < -0.1))

    // console.log({
    //   angleSide: angleSide,
    //   newAngle: points.floorSide.angle(points.frontWaistCenterTemp),
    // })

    paths.sideSeamFrontTemp = paths.sideSeamFrontTemp.rotate(
      points.floorSide.angle(points.frontWaistCenterTemp) - angleSide,
      points.floorSide
    )
    points.frontWaistCenter = points.frontWaistCenterTemp.clone()
    points.floorSide = paths.sideSeamFrontTemp.start()
    paths.sideSeamFront = paths.sideSeamFrontTemp.clone()
    paths.waistSeamFront = paths.waistSeamFrontTemp.clone().reverse().hide()
    paths.waistSeamFrontTemp.hide()
    paths.sideSeamFrontTemp.hide()
    points.waistSeamFrontStart = paths.waistSeamFront.start()

    store.set('sideSeamFront', paths.sideSeamFront.length())
    // console.log({
    //   w2f: measurements.waistToFloor,
    //   sl: paths.sideSeamFront.length(),
    //   wb2f: waistbandToFloor,
    //   wd: waistDown,
    // })

    // points.hemMiddle = points.pD.shift(270, waistToFloor * options.legLength) //.addCircle(3)
    // points.hemSide = points.hemMiddle.shift(0, measurements.heel / 4)
    // points.hemIn = points.hemMiddle.shift(180, measurements.heel / 4)
    points.hemSide = paths.sideSeamFront.reverse().shiftAlong(waistbandToFloor * legLength)
    // points.hemSideCpA = points.hemSide.shift(points.floorSide.angle(points.floorSideCpA),points.floorSide.dist(points.floorSideCpA))
    // console.log('=============')
    // paths.sideSeamFront = new Path()
    //   .move(points.hemSide)
    //   .curve(points.hemSideCpA, points.pAextraCPj, points.pAextra)
    //   .curve(points.pAextraCPu, points.pUcpA, points.pU)
    //   .hide()
    paths.sideSeamFront = paths.sideSeamFront.split(points.hemSide)[1].hide()
    store.set('sideSeamFrontHem', paths.sideSeamFront.length())

    // console.log({ po: JSON.parse(JSON.stringify(points)) })
    // console.log({ pa: JSON.parse(JSON.stringify(paths)) })

    points.hemIn = paths.insideSeamFront.intersectsY(points.hemSide.y)[0]

    paths.insideSeamFront = paths.insideSeamFront.split(points.hemIn)[0].hide()
    store.set('insideSeamFrontHem', paths.insideSeamFront.length())

    paths.legSeamFront = new Path().move(points.hemIn).line(points.hemSide).hide()

    store.set('legSeamFront', paths.legSeamFront.length())

    points.gussetFront = paths.crotchSeamFront.shiftFractionAlong(1 - options.gussetWidthFront)
    points.gussetFrontLeg = paths.insideSeamFront.shiftAlong(
      store.get('insideSeamFront') * options.gussetDepth
    )

    points.gussetFrontCp = points.gussetFront.shift(
      paths.crotchSeamFront.angleAt(points.gussetFront) + 90,
      // store.get('sideSeamFront') * options.gussetDepth * 0.25
      store.get('insideSeamFront') * options.gussetDepth * 0.5 * (1 - options.gussetWidthFront)
    )

    // console.log({
    //   a: store.get('insideSeamFront') * options.gussetDepth * 0.25,
    //   b: store.get('insideSeamFront') * options.gussetDepth * 0.5 * (1 - options.gussetWidthFront),
    //   c: store.get('insideSeamFront') * options.gussetDepth * 0.5 * options.gussetWidthFront,
    // })

    paths.gussetFront = new Path()
      .move(points.gussetFront)
      .curve(points.gussetFrontCp, points.gussetFrontLeg, points.gussetFrontLeg)
      .hide()

    const csfa = paths.crotchSeamFront.split(points.gussetFront)
    paths.crotchSeamFront = csfa[0].hide()
    paths.gussetCrotchFront = csfa[1].hide()

    const isfa = paths.insideSeamFront.split(points.gussetFrontLeg)
    paths.insideSeamFront = isfa[1].hide()
    paths.gussetLegFront = isfa[0].hide()

    // paths.gussetFrontOutline = new Path()
    // .move(points.gussetFront)
    // .join(paths.gussetCrotchFront)
    // .join(paths.gussetLegFront)
    // .addClass('lining')

    let tempP = null

    // const seat = store.get('seat')
    const seat = measurements.seatBack

    // points.p2 = points.frontWaistMiddle.shift(90, seat / 11 + halfInch)
    points.p2 = points.frontWaistMiddle.shift(90, seat / 12 /* + halfInch*/)
    points.p10 = points.floorIn.shiftTowards(points.floorMiddle, -halfInch)
    rotateDistanceForP3(part, points.pR.clone(), halfInch * 2, points.floorIn)

    points.p11 = points.floorSide.shiftTowards(points.pH, -halfInch)

    rotateDistanceForP4(part, points.pU, -1 * (waist / 2 + halfInch), points.p11, points.p2)
    // console.log('=====================')
    // console.log(paths.sideSeamBack.length())
    // points.hemInBack = points.hemIn.shiftTowards(points.hemMiddle, -halfInch)
    // points.hemInBack = paths.insideSeamBack.shiftAlong(waistToFloor * options.legLength)
    // points.hemInBack = paths.insideSeamBack.intersectsY(points.hemSide.y)[0]
    // points.hemSideBack = paths.sideSeamBack.intersectsY(points.hemSide.y)[0]
    points.hemInBack = paths.insideSeamBack.shiftAlong(store.get('insideSeamFrontHem'))
    points.hemSideBack = paths.sideSeamBack.shiftAlong(
      store.get('sideSeamFront') - store.get('sideSeamFrontHem')
    )

    // const curveWithDart = addDartToCurve(
    //     part,
    //     paths.waistBandBack,
    //     paths.waistBandBack.length() * 0.45,
    //     (measurements.seatBack * 0.5 - store.get('waistbandTargetBack')) * 0.8,
    //     (measurements.waistToSeat - waistDown) *-.7
    //   )

    //   console.log({
    //     curveWithDart: JSON.parse(JSON.stringify(curveWithDart)),
    //     d: measurements.waistToSeat ,
    //     d1: waistDown,
    //     d2: measurements.waistToSeat - waistDown
    //   })

    // macro('pd',{d:10,id:'left',path:paths.curveLeftOfDart,force:true})
    // macro('ld',{d:10,id:'dart',from:paths.curveDart.start(),to:paths.curveDart.end(),force:true})
    // macro('pd',{d:10,id:'right',path:paths.curveRightOfDart,force:true})

    // macro('pd',{d:-10,id:'wbs',path:paths.waistBandBack,force:true})

    paths.insideSeamBackTemp = paths.insideSeamBack.clone().addClass('canvas').hide() // ExtraLine

    store.set('insideSeamBack', paths.insideSeamBack.length())
    paths.sideSeamBack = paths.sideSeamBack.split(points.hemSideBack)[1].hide()
    paths.insideSeamBack = paths.insideSeamBack.split(points.hemInBack)[0].hide()
    // console.log(paths.sideSeamBack.length())

    points.p2a = points.p2.shiftTowards(points.p4, halfInch)

    tempP = points.p6.shiftTowards(points.pT, 1000)
    const pathFto2a = new Path().move(points.pF).line(points.p2a)
    const path6ThroughT = new Path().move(points.p6).line(tempP)
    points.p5 = path6ThroughT.intersects(pathFto2a)[0]

    points.p5cp3 = points.p5.shiftFractionTowards(points.pF, options.pctZtoR * 2)
    points.p3cp5 = points.p3
      .shiftFractionTowards(points.pF, options.pctRtoZin)
      .shiftFractionTowards(points.p5, options.pctRtoZup / 4)

    // points.p2cp5 = points.p2.shift(
    //   points.p2.angle(points.p4) - 90,
    //   points.p2.dist(points.p5) * options.pctZtoR
    // )
    points.p2cp5 = points.p2.shiftFractionTowards(points.p5, options.pctZtoR)
    points.p5cp2 = points.p5.shift(
      points.p5.angle(points.p5cp3) + 180,
      points.p2.dist(points.p5) * options.pctZtoR
    )

    paths.crotchSeamBack = new Path()
      .move(points.p2)
      .curve(points.p2cp5, points.p5cp2, points.p5)
      .curve(points.p5cp3, points.p3cp5, points.p3)
      .hide()

    tempP = points.pH.shift(90, halfInch * 1)
    points.p10cpH = points.p10.shiftFractionTowards(tempP, options.pctKtoH)
    points.p11cpH = points.p11.shiftFractionTowards(tempP, options.pctKtoH)

    paths.legSeamBack = new Path().move(points.hemInBack).line(points.hemSideBack).hide()
    store.set('legSeamBack', paths.legSeamBack.length())

    // paths.waistSeamBack = new Path()
    //   .move(points.p4)
    //   .line(points.p2)
    //   .hide()
    //   .addText('target: ' + waistbandTargetBack, 'note center')

    paths.waistSeamBackSA = new Path()
      .move(points.p4)
      .join(paths.curveRightOfDart)
      .join(paths.curveLeftOfDart)
      .hide()
    paths.waistSeamBack = new Path()
      .move(points.p4)
      .join(paths.curveRightOfDart)
      .join(paths.curveDart)
      .join(paths.curveLeftOfDart)
      .hide()
      .addText('target: ' + waistbandTargetBack, 'note center')

    store.set('waistLengthBack', paths.curveLeftOfDart.length() + paths.curveRightOfDart.length())

    points.gussetBack = paths.crotchSeamBack.shiftFractionAlong(1 - options.gussetWidthBack)
    points.gussetBackLeg = paths.insideSeamBack.shiftAlong(
      store.get('insideSeamBack') * options.gussetDepth
    )

    points.gussetBackCp = points.gussetBack.shift(
      paths.crotchSeamBack.angleAt(points.gussetBack) + 90,
      // paths.insideSeamBack.length() * options.gussetDepth * 0.25
      store.get('insideSeamBack') * options.gussetDepth * 0.75 * (1 - options.gussetWidthBack * 4)
    )

    // console.log({
    //   a: store.get('insideSeamBack') * options.gussetDepth * 0.25,
    //   b: store.get('insideSeamBack') * options.gussetDepth * 0.5 * (1 - options.gussetWidthFront),
    //   c: store.get('insideSeamBack') * options.gussetDepth * 0.5 * options.gussetWidthFront,
    // })

    paths.gussetBack = new Path()
      .move(points.gussetBack)
      .curve(points.gussetBackCp, points.gussetBackLeg, points.gussetBackLeg)
      .hide()

    const csba = paths.crotchSeamBack.split(points.gussetBack)
    paths.crotchSeamBack = csba[0].hide()
    paths.gussetCrotchBack = csba[1].hide()

    const isba = paths.insideSeamBack.split(points.gussetBackLeg)
    paths.insideSeamBack = isba[1].hide()
    paths.gussetLegBack = isba[0].hide()

    //     paths.gussetBackOutline = new Path()
    // .move(points.gussetBack)
    // .join(paths.gussetCrotchBack)
    // .join(paths.gussetLegBack)
    // .addClass('note')

    const pocketType =
      options.frontPocketType === 'custom' ? options : pocketPresets[options.frontPocketType]
    const oFrontPocketWidth = pocketType.frontPocketWidth
    const oFrontPocketHeight = pocketType.frontPocketHeight
    const oFrontPocketCurve = pocketType.frontPocketCurve
    const oFrontPocketOpening = pocketType.frontPocketOpening
    const oFrontPocketOpeningSquareness = pocketType.frontPocketOpeningSquareness
    const oFrontPocketOpeningAspect = pocketType.frontPocketOpeningAspect
    const oFrontPocketOpeningOffset = pocketType.frontPocketOpeningOffset

    points.pocketBottomRight = paths.sideSeamFront
      .reverse()
      .shiftAlong(measurements.waistToKnee * oFrontPocketHeight)
    // points.pocketTopLeft = points.pU.shiftFractionTowards(points.pW, oFrontPocketWidth * 4)
    points.pocketTopLeft = paths.waistSeamFront.shiftFractionAlong(oFrontPocketWidth * 4)
    points.pocketBottomLeft = new Point(points.pocketTopLeft.x, points.pocketBottomRight.y)
    points.sideSeamEdgeRight = paths.sideSeamFront.edge('right')
    const rightMostEdge =
      points.pocketBottomRight.y > points.sideSeamEdgeRight.y
        ? Math.max(points.pocketBottomRight.x, points.sideSeamEdgeRight.x)
        : points.pocketBottomRight.x
    const pocketMaxWidth = Math.min(
      points.pocketBottomRight.x - points.pocketBottomLeft.x,
      points.sideSeamEdgeRight.x - points.pocketBottomLeft.x
    )
    // console.log({
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketBottomRight: points.pocketBottomRight.x,
    //   pocketBottomLeft: points.pocketBottomLeft.x,
    //   sideSeamEdgeRight: points.sideSeamEdgeRight.x,
    //   pocketBottomLeft: points.pocketBottomLeft.x,
    // })

    // paths.pocketSideSeam = paths.sideSeamFront.split(points.pocketBottomRight)[1]

    const pocketWidth = points.pocketBottomLeft.dist(points.pocketBottomRight)
    // const pocketCurveSize = pocketWidth * oFrontPocketCurve
    const pocketCurveSize = Math.min(pocketWidth * oFrontPocketCurve, pocketMaxWidth * 0.52)
    const pocketControlSize = pocketCurveSize * cbqc
    // console.log({
    //   pocketWidth: pocketWidth,
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketCurveSize: pocketCurveSize,
    //   pocketControlSize: pocketControlSize,
    //   curveSize: pocketWidth * oFrontPocketCurve,
    //   curveMaxSize: pocketMaxWidth * 0.55,
    // })
    points.pocketBottomLeftUp = points.pocketBottomLeft.shift(90, pocketCurveSize)
    points.pocketBottomLeftRight = points.pocketBottomLeft.shift(0, pocketCurveSize)
    points.pocketBottomLeftToUpCp = points.pocketBottomLeft.shift(90, pocketControlSize)
    points.pocketBottomLeftToRightCp = points.pocketBottomLeft.shift(0, pocketControlSize)
    const pocketBottomRightHelper = new Point(rightMostEdge + 10, points.pocketBottomRight.y)
    points.pocketBottomRightHelper = new Point(rightMostEdge + 10, points.pocketBottomRight.y)
    // points.pocketBottomRightUp = points.pocketBottomRight.shift(90, pocketCurveSize)
    points.pocketBottomRightUp = pocketBottomRightHelper.shift(90, pocketCurveSize)
    points.pocketBottomRightLeft = pocketBottomRightHelper.shift(180, pocketCurveSize)
    points.pocketBottomRightToLeftCp = pocketBottomRightHelper.shift(180, pocketControlSize)
    points.pocketBottomRightToUpCp = pocketBottomRightHelper.shift(90, pocketControlSize)

    if (points.pocketBottomRightToLeftCp.x > points.pocketBottomRight.x) {
      points.pocketBottomRightUp = points.pocketBottomRight.copy()
      points.pocketBottomRightLeft = points.pocketBottomRight.copy()
      points.pocketBottomRightToLeftCp = points.pocketBottomRight.copy()
      points.pocketBottomRightToUpCp = points.pocketBottomRight.copy()
    }
    paths.pocketLeftBottomCurve = new Path()
      .move(points.pocketBottomLeftUp)
      .curve(
        points.pocketBottomLeftToUpCp,
        points.pocketBottomLeftToRightCp,
        points.pocketBottomLeftRight
      )
      .hide()

    paths.pocketRightBottomCurve = new Path()
      .move(points.pocketBottomRightLeft)
      .curve(
        points.pocketBottomRightToLeftCp,
        points.pocketBottomRightToUpCp,
        points.pocketBottomRightUp
      )
      .hide()

    const mycbqc = cbqc * (1 - oFrontPocketOpeningSquareness)
    let pocketBottomRightInt = paths.sideSeamFront.intersects(paths.pocketRightBottomCurve)
    // console.log({
    //   int: pocketBottomRightInt,
    //   int2: JSON.parse(JSON.stringify(pocketBottomRightInt)),
    // })

    if (pocketBottomRightInt.length != 0) {
      points.pocketBottomRightInt = pocketBottomRightInt[0]

      paths.pocketSideSeam = paths.sideSeamFront.split(points.pocketBottomRightInt)[1].hide()
      paths.pocketRightBottomCurve = paths.pocketRightBottomCurve
        .split(points.pocketBottomRightInt)[0]
        .hide()
    } else {
      paths.pocketSideSeam = paths.sideSeamFront.split(points.pocketBottomRight)[1].hide()
    }

    createPocketOpening(
      part,
      pocketWidth,
      mycbqc,
      oFrontPocketOpening,
      oFrontPocketOpeningOffset,
      oFrontPocketOpeningAspect
    )

    // console.log({
    //   s0: paths.waistSeamFront.split(points.pocketTopLeft)[0],
    //   s1: paths.waistSeamFront.split(points.pocketTopLeft)[1],
    // })

    paths.pocketSeam = paths.waistSeamFront
      .split(points.pocketTopLeft)[0]
      .line(points.pocketBottomLeftUp)
      .join(paths.pocketLeftBottomCurve)
      .line(points.pocketBottomRightLeft)
      .join(paths.pocketRightBottomCurve)
      .join(paths.pocketSideSeam)
      .close()
      .hide()

    store.set(
      'frontPocketSeamCargoLength',
      new Path()
        .move(points.pocketTopLeft)
        .line(points.pocketBottomLeftUp)
        .join(paths.pocketLeftBottomCurve)
        .line(points.pocketBottomRightLeft)
        .join(paths.pocketRightBottomCurve)
        .length()
    )

    paths.pocketSeamOutline = paths.pocketSeam.clone()

    const segments = pathsInsidePath(paths.pocketSeam, paths.pocketOpening)
    store.set('pocketSegments', segments)

    // console.log({
    //   points: JSON.parse(JSON.stringify(points)),
    //   paths: JSON.parse(JSON.stringify(paths)),
    // })

    return part
  },
}
