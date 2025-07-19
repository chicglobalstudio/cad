import { Design } from '@freesewing/core'
import about from '../about.json' with { type: 'json' }
import { panel } from './panel.mjs'
import { waistband } from './waistband.mjs'
import { i18n } from '../i18n/index.mjs'

// Setup our new design
const Sunny = new Design({
  data: about,
  parts: [panel, waistband],
})

// Named exports
export { panel, waistband, Sunny, i18n, about }
