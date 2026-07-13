import en from './en.json' with { type: 'json' }
import godet from './godet/en.json' with { type: 'json' }
import rectangle from './rectangle/en.json' with { type: 'json' }
import sleeve from './sleeve/en.json' with { type: 'json' }
import twoPartSleeve from './two-part-sleeve/en.json' with { type: 'json' }
import threePartHood from './three-part-hood/en.json' with { type: 'json' }

export const i18n = {
  en: {
    ...en,
    p: {
      ...rectangle.p,
      ...sleeve.p,
      ...twoPartSleeve.p,
      ...threePartHood.p,
      ...godet.p,
    },
    s: {
      ...rectangle.s,
      ...sleeve.s,
      ...twoPartSleeve.s,
      ...threePartHood.s,
      ...godet.s,
    },
    o: {
      ...rectangle.o,
      ...sleeve.o,
      ...twoPartSleeve.o,
      ...threePartHood.o,
      ...godet.o,
    },
  },
}
