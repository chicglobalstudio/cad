import { Design, mergeI18n } from '@freesewing/core'
import { i18n as sarahI18n } from '@freesewing/sarah'
import { i18n as katherineI18n } from '../i18n/index.mjs'
import { back } from './back.mjs'
import { backSidePanel } from './backsidepanel.mjs'
import { backYoke } from './backyoke.mjs'
import { base } from './base.mjs'
import { binding } from './binding.mjs'
import { corseletFront } from './corseletfront.mjs'
import { corseletSideFront } from './corseletsidefront.mjs'
import { corseletSideBack } from './corseletsideback.mjs'
import { front } from './front.mjs'
import { frontDetail } from './frontdetail.mjs'
import { frontSidePanel } from './frontsidepanel.mjs'
import { frontYoke } from './frontyoke.mjs'
import { lacingBar } from './lacingbar.mjs'

import about from '../about.json' with { type: 'json' }

// Setup our new design
const Katherine = new Design({
  data: about,
  parts: [
    back,
    backSidePanel,
    backYoke,
    base,
    binding,
    corseletFront,
    corseletSideFront,
    corseletSideBack,
    front,
    frontDetail,
    frontSidePanel,
    frontYoke,
    lacingBar,
  ],
})

// Merge translations
const i18n = mergeI18n([sarahI18n, katherineI18n])

// Named exports
export {
  back,
  backSidePanel,
  backYoke,
  base,
  binding,
  corseletFront,
  corseletSideFront,
  corseletSideBack,
  front,
  frontDetail,
  frontSidePanel,
  frontYoke,
  lacingBar,
  Katherine,
  i18n,
  about,
}
