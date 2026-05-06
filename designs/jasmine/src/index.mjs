import { Design } from '@freesewing/core'
import about from '../about.json' with { type: 'json' }
import { coat } from './coat.mjs'
import { kangaroopocket } from './kangaroopocket.mjs'
import { cargopocket } from './cargopocket.mjs'
import { cargopockettop } from './cargopockettop.mjs'
import { i18n } from '../i18n/index.mjs'

// Setup our new design
const Jasmine = new Design({
  data: about,
  parts: [coat, kangaroopocket, cargopocket, cargopockettop],
})

// Named exports
export { coat, kangaroopocket, cargopocket, cargopockettop, Jasmine, i18n }
