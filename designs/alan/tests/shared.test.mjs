// This file is auto-generated | Any changes you make will be overwritten.
import { Alan, i18n } from '../src/index.mjs'

// Shared tests
import { testPatternConfig } from '../../../tests/designs/config.mjs'
import { testPatternI18n } from '../../../tests/designs/i18n.mjs'
import { testPatternDrafting } from '../../../tests/designs/drafting.mjs'
import { testPatternSampling } from '../../../tests/designs/sampling.mjs'

// Test config
testPatternConfig(Alan)

// Test translation
testPatternI18n(Alan, i18n)

// Test drafting - Change the second parameter to `true` to log errors
testPatternDrafting(Alan, false)

// Test sampling - Change the second parameter to `true` to log errors
testPatternSampling(Alan, false)
