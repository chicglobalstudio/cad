import { frontSideDart as bellaFront } from '@freesewing/bella'
import { frontOutside } from './frontoutside.mjs'
import { pctBasedOn } from '@freesewing/core'

function calculate({
  options,
  Point,
  Path,
  points,
  paths,
  Snippet,
  snippets,
  sa,
  macro,
  store,
  log,
  units,
  part,
}) {
  // NOTE: this part does not draw anything but calculates the length of the front armhole

  store.set(
    'library.sleeve.frontArmholeLength',
    new Path()
      .move(points.armhole)
      .curve(points.armholeCp2, points.armholePitchCp1, points.armholePitch)
      .curve_(points.armholePitchCp2, points.shoulder)
      .length()
  )
  log.info(`front armhole length: ${units(store.get('library.sleeve.frontArmholeLength'))}`)
  // 'frontArmholeToArmholePitch' determines notch placement
  store.set(
    'library.sleeve.frontArmholeToArmholePitch',
    new Path()
      .move(points.armhole)
      .curve(points.armholeCp2, points.armholePitchCp1, points.armholePitch)
      .length()
  )

  store.set('library.sleeve.title', { nr: 5 })

  return part.hide()
}

export const frontArmholeCalculation = {
  name: 'frontArmholeCalculation',
  from: bellaFront,
  after: frontOutside,
  draft: calculate,
  options: {
    libraryFitSleeve: true,
    legacyArmholeDepth: { bool: false, menu: 'advanced' },
    cuffEase: { pct: 20, min: 0, max: 200, ...pctBasedOn('wrist'), menu: 'fit' },
    sleevecapEase: { pct: 0, min: 0, max: 10, menu: 'fit' }, // % TODO: check values
    bicepsEase: { pct: 0, min: 0, max: 10, menu: 'fit' }, // % TODO: check values
  },
}
