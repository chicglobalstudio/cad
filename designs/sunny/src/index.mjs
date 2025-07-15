import { Design } from '@freesewing/core'
import about from '../about.json' with { type: 'json' }
import { front } from './front.mjs'
import { back } from './back.mjs'
import { waistband } from './waistband.mjs'
import { i18n } from '../i18n/index.mjs'

// Setup our new design
const Sunny = new Design({
  data: about,
  parts: [front, back, waistband],
})

// Named exports
export { front, back, waistband, Sunny, i18n, about }
