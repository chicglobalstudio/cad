import { cbqc } from '@freesewing/core'
import { frontpoints as corneliusFrontpoints } from '@freesewing/cornelius'

import { pathsInsidePath, frontPocketPresets, createFrontPocketOpening } from './shared.mjs'
import { rotateDistanceForP3, rotateDistanceForP4, addDartToCurve } from './backutils.mjs'
import * as options from './options.mjs'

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
  options,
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

    const frontPocketType =
      options.frontPocketType === 'custom' ? options : frontPocketPresets[options.frontPocketType]
    const oFrontPocketWidth = frontPocketType.frontPocketWidth
    const oFrontPocketHeight = frontPocketType.frontPocketHeight
    const oFrontPocketCurve = frontPocketType.frontPocketCurve
    const oFrontPocketOpening = frontPocketType.frontPocketOpening
    const oFrontPocketOpeningSquareness = frontPocketType.frontPocketOpeningSquareness
    const oFrontPocketOpeningAspect = frontPocketType.frontPocketOpeningAspect
    const oFrontPocketOpeningOffset = frontPocketType.frontPocketOpeningOffset

    points.frontPocketBottomRight = paths.sideSeamFront
      .reverse()
      .shiftAlong(measurements.waistToKnee * oFrontPocketHeight)
    // points.frontPocketTopLeft = points.pU.shiftFractionTowards(points.pW, oFrontPocketWidth * 4)
    points.frontPocketTopLeft = paths.waistSeamFront.shiftFractionAlong(oFrontPocketWidth * 4)
    points.frontPocketBottomLeft = new Point(
      points.frontPocketTopLeft.x,
      points.frontPocketBottomRight.y
    )
    points.sideSeamEdgeRight = paths.sideSeamFront.edge('right')
    const rightMostEdge =
      points.frontPocketBottomRight.y > points.sideSeamEdgeRight.y
        ? Math.max(points.frontPocketBottomRight.x, points.sideSeamEdgeRight.x)
        : points.frontPocketBottomRight.x
    const pocketMaxWidth = Math.min(
      points.frontPocketBottomRight.x - points.frontPocketBottomLeft.x,
      points.sideSeamEdgeRight.x - points.frontPocketBottomLeft.x
    )
    // console.log({
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketBottomRight: points.frontPocketBottomRight.x,
    //   pocketBottomLeft: points.frontPocketBottomLeft.x,
    //   sideSeamEdgeRight: points.sideSeamEdgeRight.x,
    //   pocketBottomLeft: points.frontPocketBottomLeft.x,
    // })

    // paths.frontPocketSideSeam = paths.sideSeamFront.split(points.frontPocketBottomRight)[1]

    const frontPocketWidth = points.frontPocketBottomLeft.dist(points.frontPocketBottomRight)
    // const pocketCurveSize = frontPocketWidth * oFrontPocketCurve
    const pocketCurveSize = Math.min(frontPocketWidth * oFrontPocketCurve, pocketMaxWidth * 0.52)
    const pocketControlSize = pocketCurveSize * cbqc
    // console.log({
    //   frontPocketWidth: frontPocketWidth,
    //   pocketMaxWidth: pocketMaxWidth,
    //   pocketCurveSize: pocketCurveSize,
    //   pocketControlSize: pocketControlSize,
    //   curveSize: frontPocketWidth * oFrontPocketCurve,
    //   curveMaxSize: pocketMaxWidth * 0.55,
    // })
    points.frontPocketBottomLeftUp = points.frontPocketBottomLeft.shift(90, pocketCurveSize)
    points.frontPocketBottomLeftRight = points.frontPocketBottomLeft.shift(0, pocketCurveSize)
    points.frontPocketBottomLeftToUpCp = points.frontPocketBottomLeft.shift(90, pocketControlSize)
    points.frontPocketBottomLeftToRightCp = points.frontPocketBottomLeft.shift(0, pocketControlSize)
    const pocketBottomRightHelper = new Point(rightMostEdge + 10, points.frontPocketBottomRight.y)
    points.frontPocketBottomRightHelper = new Point(
      rightMostEdge + 10,
      points.frontPocketBottomRight.y
    )
    // points.frontPocketBottomRightUp = points.frontPocketBottomRight.shift(90, pocketCurveSize)
    points.frontPocketBottomRightUp = pocketBottomRightHelper.shift(90, pocketCurveSize)
    points.frontPocketBottomRightLeft = pocketBottomRightHelper.shift(180, pocketCurveSize)
    points.frontPocketBottomRightToLeftCp = pocketBottomRightHelper.shift(180, pocketControlSize)
    points.frontPocketBottomRightToUpCp = pocketBottomRightHelper.shift(90, pocketControlSize)

    if (points.frontPocketBottomRightToLeftCp.x > points.frontPocketBottomRight.x) {
      points.frontPocketBottomRightUp = points.frontPocketBottomRight.copy()
      points.frontPocketBottomRightLeft = points.frontPocketBottomRight.copy()
      points.frontPocketBottomRightToLeftCp = points.frontPocketBottomRight.copy()
      points.frontPocketBottomRightToUpCp = points.frontPocketBottomRight.copy()
    }
    paths.frontPocketLeftBottomCurve = new Path()
      .move(points.frontPocketBottomLeftUp)
      .curve(
        points.frontPocketBottomLeftToUpCp,
        points.frontPocketBottomLeftToRightCp,
        points.frontPocketBottomLeftRight
      )
      .hide()

    paths.frontPocketRightBottomCurve = new Path()
      .move(points.frontPocketBottomRightLeft)
      .curve(
        points.frontPocketBottomRightToLeftCp,
        points.frontPocketBottomRightToUpCp,
        points.frontPocketBottomRightUp
      )
      .hide()

    const mycbqc = cbqc * (1 - oFrontPocketOpeningSquareness)
    let frontPocketBottomRightInt = paths.sideSeamFront.intersects(
      paths.frontPocketRightBottomCurve
    )
    // console.log({
    //   int: frontPocketBottomRightInt,
    //   int2: JSON.parse(JSON.stringify(frontPocketBottomRightInt)),
    // })

    if (frontPocketBottomRightInt.length != 0) {
      points.frontPocketBottomRightInt = frontPocketBottomRightInt[0]

      paths.frontPocketSideSeam = paths.sideSeamFront
        .split(points.frontPocketBottomRightInt)[1]
        .hide()
      paths.frontPocketRightBottomCurve = paths.frontPocketRightBottomCurve
        .split(points.frontPocketBottomRightInt)[0]
        .hide()
    } else {
      paths.frontPocketSideSeam = paths.sideSeamFront.split(points.frontPocketBottomRight)[1].hide()
    }

    createFrontPocketOpening(
      part,
      frontPocketWidth,
      mycbqc,
      oFrontPocketOpening,
      oFrontPocketOpeningOffset,
      oFrontPocketOpeningAspect
    )

    // console.log({
    //   s0: paths.waistSeamFront.split(points.frontPocketTopLeft)[0],
    //   s1: paths.waistSeamFront.split(points.frontPocketTopLeft)[1],
    // })

    paths.frontPocketSeam = paths.waistSeamFront
      .split(points.frontPocketTopLeft)[0]
      .line(points.frontPocketBottomLeftUp)
      .join(paths.frontPocketLeftBottomCurve)
      .line(points.frontPocketBottomRightLeft)
      .join(paths.frontPocketRightBottomCurve)
      .join(paths.frontPocketSideSeam)
      .close()
      .hide()

    store.set(
      'frontPocketSeamCargoLength',
      new Path()
        .move(points.frontPocketTopLeft)
        .line(points.frontPocketBottomLeftUp)
        .join(paths.frontPocketLeftBottomCurve)
        .line(points.frontPocketBottomRightLeft)
        .join(paths.frontPocketRightBottomCurve)
        .length()
    )

    paths.frontPocketSeamOutline = paths.frontPocketSeam.clone()

    const frontSegments = pathsInsidePath(paths.frontPocketSeam, paths.frontPocketOpening)
    store.set('frontPocketSegments', frontSegments)

    const backPocketType =
      options.backPocketType === 'custom' ? options : backPocketPresets[options.backPocketType]
    const oBackPocketWidth = backPocketType.backPocketWidth
    const oBackPocketHeight = backPocketType.backPocketHeight
    const oBackPocketCurve = backPocketType.backPocketCurve
    const oBackPocketOpening = backPocketType.backPocketOpening
    const oBackPocketOpeningSquareness = backPocketType.backPocketOpeningSquareness
    const oBackPocketOpeningAspect = backPocketType.backPocketOpeningAspect
    const oBackPocketOpeningOffset = backPocketType.backPocketOpeningOffset

    points.backPocketBottomRight = paths.sideSeamBack
      .reverse()
      .shiftAlong(measurements.waistToKnee * oBackPocketHeight)
    // points.backPocketTopLeft = points.pU.shiftFractionTowards(points.pW, oBackPocketWidth * 4)
    points.backPocketTopLeft = paths.waistSeamBack.shiftFractionAlong(oBackPocketWidth * 4)
    points.backPocketBottomLeft = new Point(
      points.backPocketTopLeft.x,
      points.backPocketBottomRight.y
    )
    points.sideSeamEdgeRight = paths.sideSeamBack.edge('right')
    const backRightMostEdge =
      points.backPocketBottomRight.y > points.sideSeamEdgeRight.y
        ? Math.max(points.backPocketBottomRight.x, points.sideSeamEdgeRight.x)
        : points.backPocketBottomRight.x
    const backPocketMaxWidth = Math.min(
      points.backPocketBottomRight.x - points.backPocketBottomLeft.x,
      points.sideSeamEdgeRight.x - points.backPocketBottomLeft.x
    )
    // console.log({
    //   backPocketMaxWidth: backPocketMaxWidth,
    //   pocketBottomRight: points.backPocketBottomRight.x,
    //   pocketBottomLeft: points.backPocketBottomLeft.x,
    //   sideSeamEdgeRight: points.sideSeamEdgeRight.x,
    //   pocketBottomLeft: points.backPocketBottomLeft.x,
    // })

    // paths.backPocketSideSeam = paths.sideSeamBack.split(points.backPocketBottomRight)[1]

    const backPocketWidth = points.backPocketBottomLeft.dist(points.backPocketBottomRight)
    // const backPocketCurveSize = backPocketWidth * oBackPocketCurve
    const backPocketCurveSize = Math.min(
      backPocketWidth * oBackPocketCurve,
      backPocketMaxWidth * 0.52
    )
    const backPocketControlSize = backPocketCurveSize * cbqc
    // console.log({
    //   backPocketWidth: backPocketWidth,
    //   backPocketMaxWidth: backPocketMaxWidth,
    //   backPocketCurveSize: backPocketCurveSize,
    //   backPocketControlSize: backPocketControlSize,
    //   curveSize: backPocketWidth * oBackPocketCurve,
    //   curveMaxSize: backPocketMaxWidth * 0.55,
    // })
    points.backPocketBottomLeftUp = points.backPocketBottomLeft.shift(90, backPocketCurveSize)
    points.backPocketBottomLeftRight = points.backPocketBottomLeft.shift(0, backPocketCurveSize)
    points.backPocketBottomLeftToUpCp = points.backPocketBottomLeft.shift(90, backPocketControlSize)
    points.backPocketBottomLeftToRightCp = points.backPocketBottomLeft.shift(
      0,
      backPocketControlSize
    )
    const backPocketBottomRightHelper = new Point(
      backRightMostEdge + 10,
      points.backPocketBottomRight.y
    )
    points.backPocketBottomRightHelper = new Point(
      backRightMostEdge + 10,
      points.backPocketBottomRight.y
    )
    // points.backPocketBottomRightUp = points.backPocketBottomRight.shift(90, backPocketCurveSize)
    points.backPocketBottomRightUp = backPocketBottomRightHelper.shift(90, backPocketCurveSize)
    points.backPocketBottomRightLeft = backPocketBottomRightHelper.shift(180, backPocketCurveSize)
    points.backPocketBottomRightToLeftCp = backPocketBottomRightHelper.shift(
      180,
      backPocketControlSize
    )
    points.backPocketBottomRightToUpCp = backPocketBottomRightHelper.shift(
      90,
      backPocketControlSize
    )

    if (points.backPocketBottomRightToLeftCp.x > points.backPocketBottomRight.x) {
      points.backPocketBottomRightUp = points.backPocketBottomRight.copy()
      points.backPocketBottomRightLeft = points.backPocketBottomRight.copy()
      points.backPocketBottomRightToLeftCp = points.backPocketBottomRight.copy()
      points.backPocketBottomRightToUpCp = points.backPocketBottomRight.copy()
    }
    paths.backPocketLeftBottomCurve = new Path()
      .move(points.backPocketBottomLeftUp)
      .curve(
        points.backPocketBottomLeftToUpCp,
        points.backPocketBottomLeftToRightCp,
        points.backPocketBottomLeftRight
      )
      .hide()

    paths.backPocketRightBottomCurve = new Path()
      .move(points.backPocketBottomRightLeft)
      .curve(
        points.backPocketBottomRightToLeftCp,
        points.backPocketBottomRightToUpCp,
        points.backPocketBottomRightUp
      )
      .hide()

    const backCBQG = cbqc * (1 - oBackPocketOpeningSquareness)
    let backPocketBottomRightInt = paths.sideSeamBack.intersects(paths.backPocketRightBottomCurve)
    // console.log({
    //   int: backPocketBottomRightInt,
    //   int2: JSON.parse(JSON.stringify(backPocketBottomRightInt)),
    // })

    if (backPocketBottomRightInt.length != 0) {
      points.backPocketBottomRightInt = backPocketBottomRightInt[0]

      paths.backPocketSideSeam = paths.sideSeamBack.split(points.backPocketBottomRightInt)[1].hide()
      paths.backPocketRightBottomCurve = paths.backPocketRightBottomCurve
        .split(points.backPocketBottomRightInt)[0]
        .hide()
    } else {
      paths.backPocketSideSeam = paths.sideSeamBack.split(points.backPocketBottomRight)[1].hide()
    }

    createBackPocketOpening(
      part,
      backPocketWidth,
      backCBQG,
      oBackPocketOpening,
      oBackPocketOpeningOffset,
      oBackPocketOpeningAspect
    )

    // console.log({
    //   s0: paths.waistSeamBack.split(points.backPocketTopLeft)[0],
    //   s1: paths.waistSeamBack.split(points.backPocketTopLeft)[1],
    // })

    paths.backPocketSeam = paths.waistSeamBack
      .split(points.backPocketTopLeft)[0]
      .line(points.backPocketBottomLeftUp)
      .join(paths.backPocketLeftBottomCurve)
      .line(points.backPocketBottomRightLeft)
      .join(paths.backPocketRightBottomCurve)
      .join(paths.backPocketSideSeam)
      .close()
      .hide()

    store.set(
      'backPocketSeamCargoLength',
      new Path()
        .move(points.backPocketTopLeft)
        .line(points.backPocketBottomLeftUp)
        .join(paths.backPocketLeftBottomCurve)
        .line(points.backPocketBottomRightLeft)
        .join(paths.backPocketRightBottomCurve)
        .length()
    )

    paths.backPocketSeamOutline = paths.backPocketSeam.clone()

    const backSegments = pathsInsidePath(paths.backPocketSeam, paths.backPocketOpening)
    store.set('backPocketSegments', backSegments)

    // console.log({
    //   points: JSON.parse(JSON.stringify(points)),
    //   paths: JSON.parse(JSON.stringify(paths)),
    // })

    return part
  },
}
