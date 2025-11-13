import { Design, mergeI18n } from '@freesewing/core'
import { i18n as sarahI18n } from '@freesewing/sarah'
import { i18n as katherineI18n } from '../i18n/index.mjs'
import { back } from './back.mjs'
import { base } from './base.mjs'
import { corseletFront } from './corseletfront.mjs'
import { front } from './front.mjs'

import about from '../about.json' with { type: 'json' }

// Setup our new design
const Katherine = new Design({
  data: about,
  parts: [base, front, back, corseletFront],
})

// Merge translations
const i18n = mergeI18n([sarahI18n, katherineI18n])

// Named exports
export { back, base, corseletFront, front, Katherine, i18n, about }
