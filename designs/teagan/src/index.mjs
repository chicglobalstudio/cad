import { Design, mergeI18n } from '@freesewing/core'
import about from '../about.json' with { type: 'json' }
import { i18n as brianI18n } from '@freesewing/brian'
import { i18n as teaganI18n } from '../i18n/index.mjs'
import { crewnecki18n } from '@freesewing/library'
import { back } from './back.mjs'
import { crewneckCollar } from '@freesewing/library'
import { front } from './front.mjs'
import { sleeve } from './sleeve.mjs'

// Setup our new design
const Teagan = new Design({
  data: about,
  parts: [back, crewneckCollar, front, sleeve],
})

// Merge translations
const i18n = mergeI18n([crewnecki18n, brianI18n, teaganI18n])

// Named exports
export { back, crewneckCollar, front, sleeve, Teagan, i18n, about }
