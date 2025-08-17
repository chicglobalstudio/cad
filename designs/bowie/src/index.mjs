import { Design, mergeI18n } from '@freesewing/core'
import { i18n as sarahI18n } from '@freesewing/sarah'
import { i18n as galeI18n } from '@freesewing/sarah'
import { i18n as bowieI18n } from '../i18n/index.mjs'
import { front } from './front.mjs'
import { frontGodet } from './frontgodet.mjs'
import { back } from './back.mjs'
import { backGodet } from './backgodet.mjs'
import { sideFront } from './sidefront.mjs'
import { sideBack } from './sideback.mjs'
import { sideGodet } from './sidegodet.mjs'
import { backWaistband } from './backwaistband.mjs'
import { frontWaistband } from './frontwaistband.mjs'
import about from '../about.json' with { type: 'json' }

// Setup our new design
const Bowie = new Design({
  data: about,
  parts: [
    front,
    back,
    sideFront,
    sideBack,
    backWaistband,
    frontWaistband,
    frontGodet,
    sideGodet,
    backGodet,
  ],
})

// Merge translations
const i18n = mergeI18n([sarahI18n, galeI18n, bowieI18n])

// Named exports
export { front, back, frontWaistband, backWaistband, sideFront, sideBack, Bowie, i18n, about }
