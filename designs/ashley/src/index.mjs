import { Design, mergeI18n } from '@freesewing/core'
import { i18n as titanI18n } from '@freesewing/titan'
import { i18n as ashleyI18n } from '../i18n/index.mjs'
import { front } from './front.mjs'
import { back } from './back.mjs'
import { pocket } from './pocket.mjs'
import { pocket_facing } from './pocket_facing.mjs'
import { pocket_back } from './pocket_back.mjs'
import { yoke } from './yoke.mjs'
import { flyFacing } from './fly-facing.mjs'
import { flyExtension } from './fly-extension.mjs'
import { waistband } from './waistband.mjs'
import about from '../about.json' with { type: 'json' }
import { waistbandCurved } from './waistband-curved.mjs'
import { beltLoops } from './beltloops.mjs'

// Setup our new design
const Ashley = new Design({
  data: about,
  parts: [
    front,
    back,
    pocket,
    pocket_facing,
    pocket_back,
    yoke,
    flyFacing,
    waistband,
    flyExtension,
    waistbandCurved,
    beltLoops,
  ],
})

// Merge translations
const i18n = mergeI18n([titanI18n, ashleyI18n])

// Named exports
export {
  front,
  back,
  pocket,
  pocket_facing,
  pocket_back,
  flyFacing,
  flyExtension,
  waistband,
  waistbandCurved,
  beltLoops,
  yoke,
  Ashley,
  i18n,
  about,
}
