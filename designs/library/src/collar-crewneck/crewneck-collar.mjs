import { pctBasedOn } from '@freesewing/core'
import { ringsectorPlugin } from '@freesewing/plugin-ringsector'
import { pathUtilsPlugin } from '@freesewing/plugin-path-utils'

function libraryCrewneckCollar({
  sa,
  Point,
  points,
  Path,
  paths,
  log,
  options,
  macro,
  measurements,
  store,
  utils,
  Snippet,
  snippets,
  part,
}) {
  if (!options.hasCollar) return part

  const toRadians = (degrees) => degrees * (Math.PI / 180)

  const collarShrinkFactor = options.collarSmaller
  const collarSizeFactor = options.collarWidth

  const neckOpeningCircumference =
    Math.max(store.get('lengthFrontNeckOpening') || 0, store.get('frontNeckSeamLength') * 2 || 0) +
    Math.max(store.get('lengthBackNeckOpening') || 0, store.get('backNeckSeamLength') * 2 || 0)
  if (!neckOpeningCircumference) {
    const desc = 'Cannot find the neck opening length, so no collar can be drafted.'
    store.flag.warn({
      title: `Missing neck opening length`,
      desc,
      suggest: {
        text: "Check this pattern to make sure it's compatible with the collar.",
        icon: 'fixme',
      },
    })
    store.log.warn(desc)
    return part
  }

  const idealCollarWidth = collarSizeFactor * measurements.head

  // derrived
  const desiredOuterCollarCircumference = neckOpeningCircumference * collarShrinkFactor
  const bodySpanDegrees = 360 - 4 * measurements.shoulderSlope

  // make sure it fits over the head and isn't smaller than the neck
  const innerCollarCircumference = Math.max(
    desiredOuterCollarCircumference - utils.deg2rad(bodySpanDegrees) * idealCollarWidth,
    measurements.neck * (1 + options.allowedSmallerThanNeck),
    measurements.head * options.headStretchFactor
  )

  const uncheckedCollarWidth = Math.min(
    idealCollarWidth,
    (desiredOuterCollarCircumference - innerCollarCircumference) / utils.deg2rad(bodySpanDegrees)
  )

  if (uncheckedCollarWidth < 0) {
    const desc =
      "There's not enough room for a collar between your neck seam and neck so we didn't draft the collar."
    store.flag.warn({
      title: `Need room for collar`,
      desc,
      suggest: {
        text: 'Either expand the neck opening or check your neck measurement.',
        icon: 'fixme',
      },
    })
    store.log.warn(desc)
    return part
  }
  const collarWidth = Math.max(uncheckedCollarWidth, 12.7)
  if (part.shorthand().units(collarWidth) !== part.shorthand().units(idealCollarWidth)) {
    const desc = `You wanted a collar ${part.shorthand().units(idealCollarWidth)} wide, but the neck only had room for a ${part.shorthand().units(collarWidth)} wide collar.`
    store.flag.warn({
      title: `Adjusted collar width`,
      desc,
      suggest: {
        text: 'Make the neck opening larger to make room for a larger collar.',
        icon: 'fixme',
      },
    })
    store.log.warn(desc)
  }

  const neckCircumference = innerCollarCircumference

  const insideRadius =
    (neckCircumference * collarWidth) / (desiredOuterCollarCircumference - neckCircumference)
  const outsideWidth = insideRadius + collarWidth
  const getArcDegrees = (radius, length) => (length / (Math.PI * radius * 2)) * 360

  const seamDegrees = getArcDegrees(insideRadius + collarWidth, desiredOuterCollarCircumference)
  log.info('seamDegrees ' + seamDegrees)
  log.info('insideRadius ' + insideRadius)
  log.info('outsideRadius ' + (insideRadius + collarWidth))
  const collarIds = macro('ringsector', {
    id: 'collar',
    angle: seamDegrees,
    insideRadius,
    outsideRadius: insideRadius + collarWidth,
  })
  paths.seam = paths[collarIds.paths.path].clone().addClass('fabric')
  paths[collarIds.paths.path].hide()

  points.center = new Point(0, 0)
  for (let i = 0; i < 4; i++) {
    points['innerQuarter' + i] = points.__macro_ringsector_collar_ex2.rotate(
      (-seamDegrees * (i + 0.5)) / 4.0,
      points.center
    )
    points['outerQuarter' + i] = points.__macro_ringsector_collar_in2.rotate(
      (-seamDegrees * (i + 0.5)) / 4.0,
      points.center
    )
    const isBack = i == 0
    const notchType = isBack ? 'bnotch' : 'notch'
    snippets['innerQuarter' + i] = new Snippet(notchType, points['innerQuarter' + i])
    snippets['outerQuarter' + i] = new Snippet(notchType, points['outerQuarter' + i])
    if (sa) {
      snippets['innerQuarterSeamAllowance' + i] = new Snippet(
        notchType,
        points['innerQuarter' + i].shiftTowards(points.center, -sa)
      )
      snippets['outerQuarterSeamAllowance' + i] = new Snippet(
        notchType,
        points['outerQuarter' + i].shiftTowards(points.center, sa)
      )
    }
  }
  const addCollarNotches = store.get('addCollarNotches') ?? []
  addCollarNotches.forEach((addNotch) => {
    addNotch()
  })

  if (sa) {
    paths.sa = macro('sa', {
      paths: ['seam'],
      class: 'fabric sa',
    })
  }

  /*
   * Annotations
   */
  // Cutlist
  store.cutlist.setCut({ cut: 2, from: 'fabric' })

  const collarTitle = 'Collar ' + part.shorthand().units(collarWidth)
  // Title
  macro('title', { at: new Point(0, 0), nr: 4, title: collarTitle })

  // Logo
  snippets.logo = new Snippet('logo', new Point(-25, 5))

  return part
}

export const crewneckCollar = {
  name: 'library.tshirtCollar',
  measurements: ['head', 'neck', 'shoulderSlope'],
  hidden: false,
  hide: { from: false },
  options: {
    allowedSmallerThanNeck: {
      pct: 0,
      min: -20,
      max: 20,
      menu: (_settings, mergedOptions) => (mergedOptions?.hasCollar ? 'fit.collar' : false),
    },
    collarSmaller: {
      pct: 85,
      min: 60,
      max: 100,
      menu: (_settings, mergedOptions) => (mergedOptions?.hasCollar ? 'fit.collar' : false),
    },
    collarWidth: {
      pct: 5,
      min: 1,
      max: 20,
      ...pctBasedOn('head'),
      menu: (_settings, mergedOptions) => (mergedOptions?.hasCollar ? 'style.collar' : false),
    },
    headStretchFactor: {
      pct: 60,
      min: 50,
      max: 100,
      ...pctBasedOn('head'),
      menu: (_settings, mergedOptions) => (mergedOptions?.hasCollar ? 'fit.collar' : false),
    },
    hasCollar: {
      bool: false,
      menu: 'style',
    },
  },
  draft: libraryCrewneckCollar,
  plugins: [ringsectorPlugin, pathUtilsPlugin],
}
