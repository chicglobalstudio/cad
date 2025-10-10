import { Design } from '@freesewing/core'
import about from '../about.json' with { type: 'json' }
import { test } from './test.mjs'
import { back } from './back.mjs'
import { front } from './front.mjs'
import { pocketFront } from './pocketfront.mjs'
import { pocketFrontFacing } from './pocketfrontfacing.mjs'
import { pocketFrontCargo } from './pocketfrontcargo.mjs'
import { gusset } from './gusset.mjs'
import { basepoints } from './basepoints.mjs'
import { i18n } from '../i18n/index.mjs'

// Setup our new design
const Crux = new Design({
  data: about,
  parts: [back, front, pocketFront, pocketFrontCargo, pocketFrontFacing, gusset, basepoints],
})

// Named exports
export {
  back,
  front,
  pocketFront,
  pocketFrontCargo,
  pocketFrontFacing,
  gusset,
  basepoints,
  Crux,
  i18n,
  about,
}
