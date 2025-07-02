import { Point, pctBasedOn, cbqc } from '@freesewing/core'

/**
 * Helper method to calculate abolute option value based on the difference of two measurements
 *
 * @param {string} measurement1 - The first measurement to base the calculation on
 * @param {string} measurement2 - The second measurement to base the calculation on
 * @return {object} result - An object with the toAbs() and fromAbs() methods based on (measurement1 - measurement2)
 */
export function pctBasedOnDiff(measurement1, measurement2) {
  return {
    toAbs: (val, { measurements }) =>
      (measurements[measurement1] - measurements[measurement2]) * val,
    fromAbs: (val, { measurements }) =>
      Math.round((10000 * val) / (measurements[measurement1] - measurements[measurement2])) / 10000,
  }
}

/**
 * Shifts this Point a fraction in the direction of that Point
 *
 * @param {Point} that - The Point to shift towards
 * @param {float} fraction - The fraction to shift
 * @param {float} [theta=0] Additional rotation around this after shift
 * @return {Point} shifted - The new shifted Point instance
 */
Point.prototype.shiftFractionTowardsA = function (that, fraction, theta) {
  if (that instanceof Point !== true)
    this.log.warn(
      'Called `Point.shiftFractionTowards(that, fraction, theta)` but `that` is not a `Point` object'
    )
  if (typeof fraction !== 'number')
    this.log.warn('Called `Point.shiftFractionTowards` but `fraction` is not a number')
  if (theta != undefined) theta = __asNumber(theta, 'theta', 'Point.shiftFractionTowards', this.log)

  return this.__check().shiftTowardsA(that.__check(), this.dist(that) * fraction, theta)
}

/**
 * Shifts this Point outwards from that Point
 *
 * @param {Point} that - The Point to shift outwards from
 * @param {float} distance - The distance to shift
 * @param {float} [theta=0] Additional rotation around this after shift
 * @return {Point} shifted - The new shifted Point instance
 */
Point.prototype.shiftOutwardsA = function (that, distance, theta) {
  distance = __asNumber(distance, 'distance', 'Point.shiftOutwards', this.log)
  if (theta != undefined) theta = __asNumber(theta, 'theta', 'Point.shiftOutwards', this.log)
  if (that instanceof Point !== true)
    this.log.warn('Called `Point.shiftOutwards(that, distance)` but `that` is not a `Point` object')
  this.__check()
  that.__check()

  return this.__check().shiftTowardsA(that.__check(), this.dist(that) + distance, theta)
}

/**
 * Shifts this Point distance in the direction of that Point
 *
 * @param {Point} that - The Point to short towards
 * @param {float} dist - The distance to shift
 * @param (float) [theta=0] Additional rotation around this
 * @return {Point} shifted - The new shifted Point instance
 */
Point.prototype.shiftTowardsA = function (that, dist, theta) {
  dist = __asNumber(dist, 'dist', 'Point.shiftTowards', this.log)
  if (that instanceof Point !== true)
    this.log.warn('Called `Point.shiftTowards(that, distance)` but `that` is not a `Point` object')
  theta =
    theta == undefined
      ? this.angle(that.__check())
      : __asNumber(theta, 'theta', 'Point.shifTowards', this.log) + this.angle(that.__check())

  return this.__check().shift(theta, dist)
}

function draftBase({
  utils,
  Path,
  Point,
  paths,
  points,
  measurements,
  options,
  part,
  store,
  sa,
  macro,
  snippets,
  Snippet,
  scale,
}) {
  const seatWaistDiff = measurements.seat - measurements.waist
  const seatEase = seatWaistDiff * options.seatEase
  const waistEaseFront = options.waistEaseFront * seatWaistDiff
  const frontDartWidth = waistEaseFront
  const waistEaseBack = options.waistEaseBack * seatWaistDiff
  const waistRise = options.waistRist * seatWaistDiff
  const backDartWidth = waistEaseBack / 2
  const backOutsideDartLength = options.backOutsideDartLength * waistToSeat
  const backInsideDartLength = options.backInsideaDartLength * waistToSeat
  const frontDartLength = options.frontDartLength * waistToSeat
  const sLength = options.length * measurements.waistToFloor

  const qWaistBack = measurements.waist / 4 + waistEaseBack
  const qWaistFront = measurements.waist / 4 + waistEaseFront

  points.cbTop = new Point(0, 0)
  points.cbSeat = new Point(0, -measurements.waistToSeat)
  points.cbBottom = new Point(0, -sLength)

  points.sideBottom = points.cbBottom.shift(0, measurements.seat / 4 + seatEase)
  points.sideSeat = points.cbSeat.shift(0, measurements.seat / 4 + seatEase)

  points.sbWaist = new Point(qWaistBack, 0)
  points.sbTop = points.sbWaist.shift(90, waistRise)

  points.backInsideDartCenter = points.cbTop.shiftFractionTowards(points.sbTop, 1 / 3)
  points.backInsideDartBottom = points.backInsideDartCenter.shiftTowardsA(
    points.cbTop,
    backInsideDartLength,
    270
  )
  points.backOutsideDartCenter = points.cbTop.shiftFractionTowards(points.sbTop, 2 / 3)
  points.backOutsideDartBottom = points.backOutsideDartCenter.shiftTowardsA(
    points.cbTop,
    backOutsideDartLength,
    270
  )

  // points.cbTopCp =

  return part
}

export const base = {
  name: 'sarah.base',
  draft: draftBase,
  hide: { self: true },
  measurements: ['waist', 'seat', 'waistToSeat', 'waistToFloor'],
  options: {
    paperlessOffset: 15,
    seatEase: { pct: 6.25, min: 0, max: 10, ...pctBasedOnDiff('seat', 'waist'), menu: 'fit' },
    waistEaseFront: { pct: 10, min: 0, max: 10, ...pctBasedOnDiff('seat', 'waist'), menu: 'fit' },
    waistEaseBack: { pct: 17, min: 0, max: 10, ...pctBasedOnDiff('seat', 'waist'), menu: 'fit' },
    waistRise: { pct: 6, min: 0, max: 10, ...pctBasedOnDiff('seat', 'waist'), menu: 'advanced' },
    backOutsideDartLength: {
      pct: 63,
      min: 50,
      max: 75,
      ...pctBasedOn('waistToSeat'),
      menu: 'advanced',
    },
    backInsideDartLength: {
      pct: 68,
      min: 50,
      max: 75,
      ...pctBasedOn('waistToSeat'),
      menu: 'advanced',
    },
    frontDartLength: { pct: 58, min: 40, max: 80, ...pctBasedOn('waistToSeat'), menu: 'advanced' },
    length: { pct: 100, min: 20, max: 100, ...pctBasedOn('waistToFloor'), menu: 'style' },
    sideSeamCurve: {
      pct: 2.5,
      min: 0,
      max: 5,
      ...pctBasedOnDiff('waist', 'seat'),
      menu: 'advanced',
    },
    hem: {
      pct: 10,
      min: 100,
      max: 500,
      fromAbs: function (mm, settings) {
        return mm / (settings.sa ? settings.sa : 10)
      },
      toAbs: function (pct, settings) {
        return pct * (settings.sa ? settings.sa : 10)
      },
      menu: 'style',
    },
  },
}
