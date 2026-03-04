import { front } from './front.mjs'
import { back } from './back.mjs'

function draftPercyWaistFront({
  points,
  Point,
  paths,
  Path,
  options,
  complete,
  measurements,
  store,
  macro,
  utils,
  snippets,
  Snippet,
  sa,
  log,
  part,
}) {
  //Total width of garment at top of body pieces

  const garmentTopCircumference =
    (store.get('back_waist_width') + store.get('front_waist_width')) * 2

  const seatEased = measurements.seat * (1 + options.seatEase)
  const waistEased = measurements.waist * (1 + options.waistEase)
  const waistFrontEased = measurements.waistFront * (1 + options.waistEase)
  const waistBackEased = measurements.waistBack * (1 + options.waistEase)

  const waistToSeatSlope = (seatEased - waistEased) / measurements.waistToSeat

  /*log.info(
    "The front center point is below the body's waist by " +
      (options.waistbandWidth * measurements.waistToFloor +
        (1 - options.waistHeight) * measurements.waistToHips)
  )*/
  const garmentEdgeBelowWaist =
    options.waistbandWidth * measurements.waistToFloor +
    (1 - options.waistHeight) * measurements.waistToHips

  const waistToSeatSlopeFront =
    (store.get('front_waist_width') * 2 - waistFrontEased) / garmentEdgeBelowWaist
  const waistToSeatSlopeBack =
    (store.get('back_waist_width') * 2 - waistBackEased) / garmentEdgeBelowWaist

  //Total cicumference of top of waistband
  const waistbandTopCircumference =
    waistEased + waistToSeatSlope * measurements.waistToHips * (1 - options.waistHeight)

  //total length of front top of waistband
  const waistbandTopFront =
    waistFrontEased + waistToSeatSlopeFront * measurements.waistToHips * (1 - options.waistHeight)
  //total length of back top of waistband
  const waistbandTopBack =
    waistBackEased + waistToSeatSlopeBack * measurements.waistToHips * (1 - options.waistHeight)

  store.set('garmentTopCircumference', garmentTopCircumference)
  store.set('waistbandTopCircumference', waistbandTopCircumference)
  store.set('waistbandTopFront', waistbandTopFront)
  store.set('waistbandTopBack', waistbandTopBack)

  const length = store.get('frontPanelWidth')
  log.info('Front panel length is ' + length)
  const width = options.waistbandWidth * measurements.waistToFloor
  store.set('waistbandWidth', width)

  const waistbandTopRatio = waistbandTopCircumference / garmentTopCircumference
  const waistbandTopRatioFront = waistbandTopFront / (store.get('front_waist_width') * 2)
  const waistbandTopRatioBack = waistbandTopBack / (store.get('back_waist_width') * 2)
  store.set('waistbandTopRatio', waistbandTopRatio)
  store.set('waistbandTopRatioFront', waistbandTopRatioFront)
  store.set('waistbandTopRatioBack', waistbandTopRatioBack)

  const circleOuterRadius = width / (1 - waistbandTopRatioFront)
  store.set('waistband_outer_radius', circleOuterRadius)
  const circleInnerRadius = circleOuterRadius - width
  store.set('waistband_inner_radius', circleInnerRadius)

  const circlePercentage = length / (2 * 3.14 * circleOuterRadius)
  const circleAngle = circlePercentage * 360
  log.info(
    'front waistband is ' + circlePercentage + ' of total circle, or ' + circleAngle + ' degrees'
  )

  part.hide()
  return part
}

export const waist_angle_calculator = {
  name: 'percy.waist_angle_calculator',
  measurements: [],
  after: [front, back],
  options: {},
  draft: draftPercyWaistFront,
}
