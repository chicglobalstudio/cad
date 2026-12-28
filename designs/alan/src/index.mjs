import { Design } from '@freesewing/core'
import about from '../about.json' with { type: 'json' }
import { i18n } from '../i18n/index.mjs'
// Parts
import { profile } from './profile.mjs'
import { crown } from './crown.mjs'
import { sidewall } from './sidewall.mjs'
import { brim } from './brim.mjs'

// Create new design
const Alan = new Design({
  data: about,
  parts: [profile, crown, sidewall, brim],
})

// Named exports
export { profile, crown, sidewall, brim, Alan, i18n, about }
