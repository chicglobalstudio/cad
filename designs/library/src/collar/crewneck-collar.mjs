import { pctBasedOn } from '@freesewing/core'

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
  Snippet,
  snippets,
  part,
}) {
  if (!options.includeCollar) return part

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
    desiredOuterCollarCircumference - toRadians(bodySpanDegrees) * idealCollarWidth,
    measurements.neck * (1 + options.allowedSmallerThanNeck),
    measurements.head * options.headStretchFactor
  )

  const uncheckedCollarWidth = Math.min(
    idealCollarWidth,
    (desiredOuterCollarCircumference - innerCollarCircumference) / toRadians(bodySpanDegrees)
  )

  if (uncheckedCollarWidth < 12.7) {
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
  if (uncheckedCollarWidth < idealCollarWidth) {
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

  const drawCollar = (inside, width, arcDegreesInside, arcDegreesOutside, includeNotch = false) => {
    const midAngle = (arcDegreesInside + arcDegreesOutside) / 2.0
    points.innerCollarStart = new Point(
      Math.cos(((-arcDegreesInside / 2.0) * Math.PI) / 180) * inside,
      -Math.sin(((-arcDegreesInside / 2.0) * Math.PI) / 180) * inside
    )
    const innerCollar = new Path()
      .move(points.innerCollarStart)
      .circleSegment(arcDegreesInside, new Point(0, 0))
    const innerEdge = innerCollar.end()
    points.innerCollarEnd = innerCollar.end()

    log.info('putting notches')

    const putNotches = (arc, prefix) => {
      if (includeNotch) {
        snippets[prefix + 'CollarStart'] = new Snippet('notch', arc.start())
        snippets[prefix + 'CollarEnd'] = new Snippet('notch', arc.end())
        snippets[prefix + 'CollarFirstQuarter'] = new Snippet('notch', arc.shiftFractionAlong(0.25))
        snippets[prefix + 'CollarHalf'] = new Snippet('notch', arc.shiftFractionAlong(0.5))
        snippets[prefix + 'CollarLastQuarter'] = new Snippet('notch', arc.shiftFractionAlong(0.75))
      }
    }

    points.outerCollarStart = new Point(
      Math.cos(((arcDegreesOutside / 2.0) * Math.PI) / 180) * (inside + width),
      -Math.sin(((arcDegreesOutside / 2.0) * Math.PI) / 180) * (inside + width)
    )

    const outerCollar = new Path()
      .move(points.outerCollarStart)
      .circleSegment(-arcDegreesOutside, new Point(0, 0))

    putNotches(innerCollar, 'inner')
    putNotches(outerCollar, 'outer')

    const addCollarNotches = store.get('addCollarNotches') ?? []
    addCollarNotches.forEach((addNotch) => {
      addNotch()
    })

    return innerCollar.join(outerCollar).close()
  }

  const seamDegrees = getArcDegrees(insideRadius + collarWidth, desiredOuterCollarCircumference)
  paths.seam = drawCollar(insideRadius, collarWidth, seamDegrees, seamDegrees, true).attr(
    'class',
    'fabric'
  )

  if (sa) {
    const extraInnerDegrees = (sa / (2.0 * Math.PI * (insideRadius - sa))) * 360
    const extraOuterDegrees = (sa / (2.0 * Math.PI * (insideRadius + sa + collarWidth))) * 360
    paths.sa = drawCollar(
      insideRadius - sa,
      collarWidth + 2 * sa,
      seamDegrees + 2 * extraInnerDegrees,
      seamDegrees + 2 * extraOuterDegrees
    ).attr('class', 'fabric sa')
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
      menu: (_settings, mergedOptions) => (mergedOptions?.includeCollar ? 'fit.collar' : false),
    },
    collarSmaller: {
      pct: 85,
      min: 60,
      max: 100,
      menu: (_settings, mergedOptions) => (mergedOptions?.includeCollar ? 'fit.collar' : false),
    },
    collarWidth: {
      pct: 5,
      min: 1,
      max: 20,
      ...pctBasedOn('head'),
      menu: (_settings, mergedOptions) => (mergedOptions?.includeCollar ? 'style.collar' : false),
    },
    headStretchFactor: {
      pct: 60,
      min: 50,
      max: 100,
      ...pctBasedOn('head'),
      menu: (_settings, mergedOptions) => (mergedOptions?.includeCollar ? 'fit.collar' : false),
    },
    includeCollar: {
      bool: false,
      menu: 'advanced',
    },
  },
  draft: libraryCrewneckCollar,
}
