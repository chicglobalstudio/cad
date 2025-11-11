import { Design, mergeI18n } from '@freesewing/core'
import { i18n as sarahI18n } from '@freesewing/sarah'
import { i18n as katherineI18n } from '../i18n/index.mjs'
import { front } from './front.mjs'
import { back } from './back.mjs'
import { base } from './base.mjs'

import about from '../about.json' with { type: 'json' }

// Setup our new design
const Katherine = new Design({
  data: about,
  parts: [base, front, back],
})

// Merge translations
const i18n = mergeI18n([sarahI18n, katherineI18n])

// Named exports
export { front, back, base, Katherine, i18n, about }
