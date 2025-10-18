import { Design } from '@freesewing/core'
import about from '../about.json' with { type: 'json' }
import { test } from './test.mjs'
import { back } from './back.mjs'
import { front } from './front.mjs'
import { frontPocketPoints } from './frontpocketpoints.mjs'
import { pocketBack } from './pocketback.mjs'
import { pocketBackFacing } from './pocketbackfacing.mjs'
import { pocketFront } from './pocketfront.mjs'
import { pocketFrontFacing } from './pocketfrontfacing.mjs'
import { pocketFrontCargo } from './pocketfrontcargo.mjs'
import { gusset } from './gusset.mjs'
import { basepoints } from './basepoints.mjs'
import { i18n } from '../i18n/index.mjs'

// Setup our new design
const Crux = new Design({
  data: about,
  // parts: [back, front, pocketBack, pocketBackFacing, pocketFront, pocketFrontCargo, pocketFrontFacing, gusset, basepoints],
  parts: [front, gusset, basepoints, frontPocketPoints],
})

// Named exports
// export {
//   back,
//   front,
//   pocketBack,
//   pocketBackFacing,
//   pocketFront,
//   pocketFrontCargo,
//   pocketFrontFacing,
//   gusset,
//   basepoints,
//   Crux,
//   i18n,
//   about,
// }
export { front, gusset, basepoints, frontPocketPoints, Crux, i18n, about }
