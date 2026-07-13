import { Design, mergeI18n } from '@freesewing/core'
import { i18n as sarahI18n } from '@freesewing/sarah'
import { i18n as galeI18n } from '@freesewing/gale'
import { i18n as bowieI18n } from '../i18n/index.mjs'
import { godet } from '@freesewing/library'
import { front } from './front.mjs'
import { base } from './base.mjs'
import { back } from './back.mjs'
import { sideFront } from './sidefront.mjs'
import { sideBack } from './sideback.mjs'
import { backWaistband } from './backwaistband.mjs'
import { frontWaistband } from './frontwaistband.mjs'
import about from '../about.json' with { type: 'json' }

export const backGodet = {
  ...godet,
  after: [base],
  name: 'bowie.backGodet',
}

export const frontGodet = {
  ...godet,
  after: [base],
  name: 'bowie.frontGodet',
}

export const sideGodet = {
  ...godet,
  after: [base],
  name: 'bowie.sideGodet',
}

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
