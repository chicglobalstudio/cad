import { Design, mergeI18n } from '@freesewing/core'
import { i18n as sarahI18n } from '@freesewing/sarah'
import { i18n as galeI18n } from '../i18n/index.mjs'
import { front } from './front.mjs'
import { back } from './back.mjs'
import { base } from './base.mjs'
import { godet } from '@freesewing/library'
import about from '../about.json' with { type: 'json' }

// Setup our new design
const Gale = new Design({
  data: about,
  parts: [front, back, godet],
})

// Merge translations
const i18n = mergeI18n([sarahI18n, galeI18n])

// Named exports
export { front, back, godet, base, Gale, i18n, about }
