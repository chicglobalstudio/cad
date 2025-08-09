import { base } from './base.mjs'
import { front } from './front.mjs'
import { back as umbraBack } from './back.mjs'

export const gusset = {
  name: 'umbra.gusset',
  // from: base,
  draft: draftUmbraGusset,
}

/*
 * This drafts the front of Umbra, or rather recycles what's needed from base
 */
function draftUmbraGusset({
  log,
  Point,
  Path,
  points,
  paths,
  store,
  sa,
  Snippet,
  snippets,
  options,
  expand,
  macro,
  units,
  part,
  Part,
}) {
  if (options.frontLining || options.bulge > 2) return part.hide()

  function interpolateValue(v1, v2, v3, factor) {
    if (factor < 0.5) {
      return 2 * (v2 * factor + v1 * (0.5 - factor))
    }
    return 2 * (v3 * (factor - 0.5) + v2 * (1 - factor))
  }

  // const crotchSeam = store.get("useBack") ? 1 : (options.liningBackPosition / 2 + .5)
  const newOptions = { ...options, splitPosition: 1, flipBack: false, bulge: 0 }

  const tmpPart = { ...part.shorthand(), options: newOptions }

  base.draft(tmpPart)
  // front.draft(tmpPart)
  // if (store.get('useBack'))
  //   umbraBack.draft(tmpPart)

  points.cfMiddle = points.cfGusset.shiftFractionTowards(points.cfMaxSplit, options.splitPosition)
  /*
   * Determine Lining front location
   */
  // rescale option
  const lfFactor = (1 + options.liningFrontPosition) / 2
  const lbFactor = (1 + options.liningBackPosition) / 2

  //calculate front and back
  const miny = Math.min(
    points.cfWaistbandDipFront.y,
    points.cfWaistband.y,
    points.sideWaistbandFront.y
  )
  const maxy = Math.max(
    points.cfWaistbandDipBack.y,
    points.cfWaistbandBack.y,
    points.sideWaistbandBack.y
  )

  const cfFrontY = interpolateValue(maxy, points.cfMiddle.y, miny, lfFactor)
  const cfBackY = interpolateValue(miny, points.cfMiddle.y, maxy, lbFactor)

  const maxFrontY = Math.max(points.cfWaistbandDipFront.y, points.sideLegFront.y)

  points.cfLiningFront = new Point(0, cfFrontY)
  const useFront = cfFrontY <= maxFrontY
  if (useFront) {
    // lining starts above waistband dip or leg holes, just use the front waistband
    log.info('Front of lining starts above waistband dip or leg holes. Using front waistband')
  }

  const minBackY = Math.min(points.sideLegBack.y, points.cfWaistbandDipBack.y)
  const useBack = cfBackY >= minBackY
  points.cfLiningBack = new Point(0, cfBackY)
  if (useBack) {
    // lining starts above waistband dip or leg holes, just use the front waistband
    log.info('Back of lining starts above waistband dip or leg holes. Using Back waistband')

    paths.elasticLegLining = paths.elasticLegFront.clone()
    paths.seamBase = new Path()
      .move(points.cfWaistbandDipBack)
      .curve(points.cfWaistbandDipCp2Back, points.cfWaistbandDipCp1Back, points.sideWaistbandBack)
      .line(points.sideLegBack)
  } else {
    points.backLiningLeg = paths.elasticLegFront.intersectsY(cfBackY)[0]

    const [elasticLegLiningBack, elasticLegLining] = paths.elasticLegFront
      .hide()
      .split(points.backLiningLeg)
    paths.elasticLegLining = elasticLegLining.hide()

    paths.seamBase = new Path().move(points.cfLiningBack).line(points.backLiningLeg)
  }

  if (useFront) {
    paths.seamBase = paths.seamBase
      .join(paths.elasticLegLining)
      .line(points.sideWaistbandFront)
      .curve(
        points.cfWaistbandDipCp1Front,
        points.cfWaistbandDipCp2Front,
        points.cfWaistbandDipFront
      )
  } else {
    points.frontLiningLeg = paths.elasticLegLining.intersectsY(cfFrontY)[0]
    const [elasticLegLiningGusset, elasticLegLiningFront] = paths.elasticLegLining.split(
      points.frontLiningLeg
    )
    paths.elasticLegLiningFront = elasticLegLiningFront.hide()
    paths.elasticLegLiningGusset = elasticLegLiningGusset.hide()
    paths.seamBase = paths.seamBase.join(paths.elasticLegLiningGusset).line(points.cfLiningFront)
  }
  if (expand) {
    macro('mirror', {
      mirror: [new Point(0, 0), new Point(0, 100)],
      paths: ['seamBase'],
      clone: true,
    })
    paths.seam = paths.seamBase.join(paths.mirroredSeamBase.reverse())
    paths.mirroredSeamBase.hide()
  } else {
    paths.seam = paths.seamBase.clone().close()
  }

  macro(expand ? 'grainline' : 'cutonfold', {
    from: points[useFront ? 'cfWaistbandDipFront' : 'cfLiningFront'],
    to: points[useBack ? 'cfWaistbandDipBack' : 'cfLiningBack'],
  })

  store.cutlist.addCut({ from: 'lining', onFold: !expand })
  points.title = points.cfLiningFront.shift(-45, 20).shift(-90, 40)

  macro('title', {
    at: points.title,
    nr: 3,
    title: 'gusset',
  })

  return part
}
