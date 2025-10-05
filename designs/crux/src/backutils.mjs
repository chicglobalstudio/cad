// import { utils } from "mocha"

import { measurements } from '../../../packages/config/src/measurements.mjs'

export function rotateDistanceForP3(part, point, distance, center) {
  const { options, Path, points, paths, store, log } = part.shorthand()

  const length = store.get('insideSeamFront')

  const dCenter = point.dist(center)
  let angle = Math.atan(distance / dCenter) * (180 / Math.PI)
  let aOffset = (distance / dCenter) * -3 //angle *-.05;

  let pDistance,
    dOffset,
    pLength,
    dLength = 0
  let iteration = 0

  do {
    points.p3 = point.rotate(angle, center)

    points.p3cp10 = points.p3
      .shiftFractionTowards(points.pF, options.pctRtoKin)
      .shiftFractionTowards(points.p10, options.pctRtoKdown)
    points.p10cp3 = points.p10
      .shiftFractionTowards(points.floorMiddle, -1 * (options.pctKtoRout + options.fullness))
      .shiftFractionTowards(points.p3, options.pctKtoRup)

    paths.insideSeamBack = new Path()
      .move(points.p3)
      .curve(points.p3cp10, points.p10cp3, points.p10)
      .hide()

    pLength = paths.insideSeamBack.length()

    pDistance = point.dist(points.p3)
    dOffset = distance - pDistance
    dLength = pLength - length

    if (dLength > 0.1) point = point.shiftTowards(center, 0.9 * dLength)
    else if (dLength < -0.1) point = point.shiftTowards(center, 0.8 * dLength)
    else {
      if (dOffset > 0) {
        if (aOffset > 0) aOffset *= 0.8
        else aOffset *= -0.8
      } else {
        if (aOffset > 0) aOffset *= -0.9
        else aOffset *= 0.9
      }
      angle += aOffset
    }

    iteration++

    // console.log({
    //   i: iteration,
    //   do: dOffset,
    //   dl: dLength,
    //   a: angle,
    // })
  } while ((dOffset > 0.1 || dOffset < -0.1 || dLength < -0.1 || dLength > 0.1) && iteration < 100)

  if (iteration >= 100) {
    log.error('Could not find a point for "3" within 100 iterations')
  }
}

export function rotateDistanceForP4(part, point, distance, center, origin) {
  const { options, Path, points, paths, store, utils, log } = part.shorthand()

  let aCPu,
    aCPj,
    a4to11 = null

  const length = store.get('sideSeamFront')
  const halfInch = store.get('halfInch')
  let pLength,
    dLength,
    pDistance,
    dOffset = 0

  let pivotAngle, originalAngle, angleChange

  const dCenter = point.dist(center)

  let direction = 1

  let angle = Math.atan(Math.abs(distance) / dCenter) * (180 / Math.PI)
  if (distance < 0) {
    angle = 360 - angle
    distance *= -1
    direction = -1
  }

  // let p = point.rotate(angle, center)
  // let aOffset = (origin.dist(p) / dCenter) * -3 //angle *-.15;

  // points.pY = points.p5shiftTowards(points.pT,measurements.seatBack*.5).addCircle(7)
  // points.p6 = points.p5shiftTowards(points.pT,measurements.seatBack*.5 +halfInch*4).addCircle(9)

  let p = undefined
  let p4Length = length
  let iteration = 0

  // console.log({i:JSON.parse(JSON.stringify(utils.circlesIntersect(points.p2,store.get('waistbandTargetBack'), center,p4Length)))})
  // points.p4temp0 = utils.circlesIntersect(points.p2,store.get('waistbandTargetBack'), center,p4Length)[0].addCircle(5)
  // points.p4temp1 = utils.circlesIntersect(points.p2,store.get('waistbandTargetBack'), center,p4Length)[1].addCircle(9)
  // points.pU.addCircle(2)
  do {
    p = utils.circlesIntersect(points.p2, store.get('waistbandTargetBack'), center, p4Length)[1]
    points.p4 = p.clone()
    // points['p4_'+iteration] = p.clone().addCircle(4)

    pivotAngle = points.floorSide.angle(points.p4)
    originalAngle = points.floorSide.angle(points.pU)
    angleChange = originalAngle - pivotAngle

    points.p6 = points.floorSide.shift(
      points.floorSide.angle(points.pT) - angleChange,
      points.floorSide.dist(points.pT)
    )
    points.p7 = points.floorSide.shift(
      points.floorSide.angle(points.pA) - angleChange,
      points.floorSide.dist(points.pA)
    )
    points.p6 = points.p6.shift(
      points.floorSide.angle(points.pT) - angleChange - 90,
      halfInch * options.fullness * 2
    )
    points.p7 = points.p7.shift(
      points.floorSide.angle(points.pA) - angleChange - 90,
      halfInch * options.fullness * 2
    )

    aCPu = points.p7.dist(points.p4) * options.pctAtoO
    aCPj = points.p7.dist(points.p11) * options.pctAtoC

    a4to11 = points.p4.angle(points.p11)

    // There's a tweak in there that moves the control point in when the fullness setting increases.
    points.p7cp4 = points.p7.shift(a4to11 + 180 + 5 * options.fullness, aCPu)
    points.p7cp11 = points.p7.shift(a4to11, aCPj)

    points.p4cp7 = points.p4.shiftFractionTowards(points.p7cp4, options.pctUtoA)
    points.p11cp7 = points.p11
      .shiftFractionTowards(points.p7cp11, options.pctJtoA)
      .shift(0, points.p11.dist(points.pH) * options.fullness)

    paths.sideSeamBack = new Path()
      .move(points.p11)
      .curve(points.p11cp7, points.p7cp11, points.p7)
      .curve(points.p7cp4, points.p4cp7, points.p4)
      .hide()

    pLength = paths.sideSeamBack.length()

    dOffset = 0
    dLength = length - pLength

    p4Length += dLength

    console.log({
      i: iteration,
      dLength: dLength,
      pl: pLength,
      pa: pivotAngle,
      ac: angleChange,
    })

    iteration++
  } while ((dOffset > 0.1 || dOffset < -0.1 || dLength > 0.1 || dLength < -0.1) && iteration < 100)

  if (iteration >= 100) {
    // log.error('Could not find a point for "4" within 100 iterations')
  }
}
