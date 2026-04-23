import { backPoints } from '@freesewing/noble'
import { frontArmholeCalculation } from './frontArmholeCalculation.mjs'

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
  // NOTE: this part does not draw anything but calculates the length of the back armhole

  store.set('library.sleeve.backArmholeLength', paths.armhole.length())
  // 'backArmholeToArmholePitch' determines notch placement
  store.set(
    'library.sleeve.backArmholeToArmholePitch',
    paths.armhole.length() * (1 - store.get('backArmholeDartPosition'))
  )

  return part.hide()
}

export const backArmholeCalculation = {
  name: 'backArmholeCalculation',
  from: backPoints,
  after: frontArmholeCalculation,
  draft: calculate,
}
