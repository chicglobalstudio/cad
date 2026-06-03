/*
 * Route configuration for the FreeSewing.eu
 *
 * We do not use a frontend framework, but instead rely on
 * React Router for routing. This means we configure routing explicitly.
 *
 * All routes are lazy-loaded for code splitting.
 *
 * The routes are auto-generated. We do this so that our bundler can do
 * a static analysis of all the import paths, which we cannot do if we
 * generate them dynamically.
 *
 * See scripts/05-routes.mjs for details.
 */
import { Routes, Route } from 'react-router'
import { lazy, Suspense } from 'react'
import { PageWrapper } from 'components/Layout'
import { BlogPost } from 'components/Blog'
import { ShowcasePost } from 'components/Showcase'
import { NewsletterPost } from 'components/Newsletter'
import { DesignIcon } from '@freesewing/react/components/Icon'

/*
 * Loading fallback (shows daisyUI spinner)
 *
 * Might want to make this a bit more FreeSewing-themed at some point
 */
const PageLoading = () => (
  <div className="tw:flex tw:items-center tw:justify-center tw:min-h-screen">
    <span className="tw:loading tw:loading-spinner tw:loading-lg tw:text-primary" />
  </div>
)

/*
 * Helper to lazy-load page components
 */
const page = (loader) => lazy(loader)

// Auto-generated Imports
// Home & misc pages
const HomePage = page(() => import('pages/index.jsx'))
const ThemePage = page(() => import('pages/theme.jsx'))
// Index pages for posts of various types
const BlogPage = page(() => import('pages/blog.jsx'))
const ShowcasePage = page(() => import('pages/showcase.jsx'))
const NewsletterPage = page(() => import('pages/newsletter.jsx'))

// Designs
const DesignsPage = page(() => import('mdx/designs/index.mdx'))
const DesignPageAaron = page(() => import('mdx/designs/aaron.mdx'))
const DesignPageAlbert = page(() => import('mdx/designs/albert.mdx'))
const DesignPageAshley = page(() => import('mdx/designs/ashley.mdx'))
const DesignPageBee = page(() => import('mdx/designs/bee.mdx'))
const DesignPageBella = page(() => import('mdx/designs/bella.mdx'))
const DesignPageBenjamin = page(() => import('mdx/designs/benjamin.mdx'))
const DesignPageBent = page(() => import('mdx/designs/bent.mdx'))
const DesignPageBibi = page(() => import('mdx/designs/bibi.mdx'))
const DesignPageBob = page(() => import('mdx/designs/bob.mdx'))
const DesignPageBreanna = page(() => import('mdx/designs/breanna.mdx'))
const DesignPageBrian = page(() => import('mdx/designs/brian.mdx'))
const DesignPageBruce = page(() => import('mdx/designs/bruce.mdx'))
const DesignPageCarlita = page(() => import('mdx/designs/carlita.mdx'))
const DesignPageCarlton = page(() => import('mdx/designs/carlton.mdx'))
const DesignPageCathrin = page(() => import('mdx/designs/cathrin.mdx'))
const DesignPageCharlie = page(() => import('mdx/designs/charlie.mdx'))
const DesignPageCornelius = page(() => import('mdx/designs/cornelius.mdx'))
const DesignPageCrux = page(() => import('mdx/designs/crux.mdx'))
const DesignPageDevon = page(() => import('mdx/designs/devon.mdx'))
const DesignPageDiana = page(() => import('mdx/designs/diana.mdx'))
const DesignPageFlorence = page(() => import('mdx/designs/florence.mdx'))
const DesignPageFlorent = page(() => import('mdx/designs/florent.mdx'))
const DesignPageGozer = page(() => import('mdx/designs/gozer.mdx'))
const DesignPageHi = page(() => import('mdx/designs/hi.mdx'))
const DesignPageHolmes = page(() => import('mdx/designs/holmes.mdx'))
const DesignPageHortensia = page(() => import('mdx/designs/hortensia.mdx'))
const DesignPageHuey = page(() => import('mdx/designs/huey.mdx'))
const DesignPageHugo = page(() => import('mdx/designs/hugo.mdx'))
const DesignPageJaeger = page(() => import('mdx/designs/jaeger.mdx'))
const DesignPageJane = page(() => import('mdx/designs/jane.mdx'))
const DesignPageJett = page(() => import('mdx/designs/jett.mdx'))
const DesignPageLibrary = page(() => import('mdx/designs/library.mdx'))
const DesignPageLily = page(() => import('mdx/designs/lily.mdx'))
const DesignPageLucy = page(() => import('mdx/designs/lucy.mdx'))
const DesignPageLumina = page(() => import('mdx/designs/lumina.mdx'))
const DesignPageLumira = page(() => import('mdx/designs/lumira.mdx'))
const DesignPageLunetius = page(() => import('mdx/designs/lunetius.mdx'))
const DesignPageNoble = page(() => import('mdx/designs/noble.mdx'))
const DesignPageOctoplushy = page(() => import('mdx/designs/octoplushy.mdx'))
const DesignPageOnyx = page(() => import('mdx/designs/onyx.mdx'))
const DesignPageOpal = page(() => import('mdx/designs/opal.mdx'))
const DesignPageOtis = page(() => import('mdx/designs/otis.mdx'))
const DesignPagePaco = page(() => import('mdx/designs/paco.mdx'))
const DesignPagePenelope = page(() => import('mdx/designs/penelope.mdx'))
const DesignPagePercy = page(() => import('mdx/designs/percy.mdx'))
const DesignPageSabrina = page(() => import('mdx/designs/sabrina.mdx'))
const DesignPageSandy = page(() => import('mdx/designs/sandy.mdx'))
const DesignPageSarah = page(() => import('mdx/designs/sarah.mdx'))
const DesignPageShale = page(() => import('mdx/designs/shale.mdx'))
const DesignPageShelly = page(() => import('mdx/designs/shelly.mdx'))
const DesignPageShin = page(() => import('mdx/designs/shin.mdx'))
const DesignPageSimon = page(() => import('mdx/designs/simon.mdx'))
const DesignPageSimone = page(() => import('mdx/designs/simone.mdx'))
const DesignPageSkully = page(() => import('mdx/designs/skully.mdx'))
const DesignPageSophie = page(() => import('mdx/designs/sophie.mdx'))
const DesignPageSunny = page(() => import('mdx/designs/sunny.mdx'))
const DesignPageSven = page(() => import('mdx/designs/sven.mdx'))
const DesignPageTamiko = page(() => import('mdx/designs/tamiko.mdx'))
const DesignPageTeagan = page(() => import('mdx/designs/teagan.mdx'))
const DesignPageTiberius = page(() => import('mdx/designs/tiberius.mdx'))
const DesignPageTitan = page(() => import('mdx/designs/titan.mdx'))
const DesignPageTrayvon = page(() => import('mdx/designs/trayvon.mdx'))
const DesignPageTristan = page(() => import('mdx/designs/tristan.mdx'))
const DesignPageUma = page(() => import('mdx/designs/uma.mdx'))
const DesignPageUmbra = page(() => import('mdx/designs/umbra.mdx'))
const DesignPageWahid = page(() => import('mdx/designs/wahid.mdx'))
const DesignPageWalburga = page(() => import('mdx/designs/walburga.mdx'))
const DesignPageWaralee = page(() => import('mdx/designs/waralee.mdx'))
const DesignPageYuri = page(() => import('mdx/designs/yuri.mdx'))
const BlogPost1 = page(() => import('blog/welcome-to-freesewining-3/index.mdx'))
const BlogPost2 = page(() => import('blog/v4-6-0-crux/index.mdx'))
const BlogPost3 = page(() => import('blog/v4-5-0-library/index.mdx'))
const BlogPost4 = page(() => import('blog/v4-4-0-sophie/index.mdx'))
const BlogPost5 = page(() => import('blog/v4-3-0-percy/index.mdx'))
const BlogPost6 = page(() => import('blog/v3-umbrella-post/index.mdx'))
const BlogPost7 = page(() => import('blog/v3-2-0/index.mdx'))
const BlogPost8 = page(() => import('blog/v2-22-then-v3/index.mdx'))
const BlogPost9 = page(() => import('blog/us-and-eu/index.mdx'))
const BlogPost10 = page(() => import('blog/the-refashioners-2017/index.mdx'))
const BlogPost11 = page(() => import('blog/roundup-2019-01/index.mdx'))
const BlogPost12 = page(() => import('blog/roundup-2018-11/index.mdx'))
const BlogPost13 = page(() => import('blog/roundup-2018-10/index.mdx'))
const BlogPost14 = page(() => import('blog/roundup-2018-09/index.mdx'))
const BlogPost15 = page(() => import('blog/roundup-2018-07/index.mdx'))
const BlogPost16 = page(() => import('blog/roundup-2018-06/index.mdx'))
const BlogPost17 = page(() => import('blog/roundup-2018-05/index.mdx'))
const BlogPost18 = page(() => import('blog/roundup-2018-04/index.mdx'))
const BlogPost19 = page(() => import('blog/roundup-2018-03/index.mdx'))
const BlogPost20 = page(() => import('blog/roundup-2018-02/index.mdx'))
const BlogPost21 = page(() => import('blog/roundup-2018-01/index.mdx'))
const BlogPost22 = page(() => import('blog/roundup-2017-12/index.mdx'))
const BlogPost23 = page(() => import('blog/roundup-2017-11/index.mdx'))
const BlogPost24 = page(() => import('blog/roundup-2017-10/index.mdx'))
const BlogPost25 = page(() => import('blog/roundup-2017-09/index.mdx'))
const BlogPost26 = page(() => import('blog/react-17/index.mdx'))
const BlogPost27 = page(() => import('blog/privacy-choices/index.mdx'))
const BlogPost28 = page(() => import('blog/our-newest-design-is-the-tristan-top/index.mdx'))
const BlogPost29 = page(() => import('blog/open-for-business/index.mdx'))
const BlogPost30 = page(() => import('blog/open-backend-api/index.mdx'))
const BlogPost31 = page(() => import('blog/meet-paco/index.mdx'))
const BlogPost32 = page(() => import('blog/lets-meet-up-in-2019/index.mdx'))
const BlogPost33 = page(() => import('blog/huey-hoodie-beta/index.mdx'))
const BlogPost34 = page(() => import('blog/holmes-deerstalker-hat/index.mdx'))
const BlogPost35 = page(() => import('blog/halloween-ideas-2021/index.mdx'))
const BlogPost36 = page(() => import('blog/halloween-cosplays-2021/index.mdx'))
const BlogPost37 = page(() => import('blog/gdpr-ready/index.mdx'))
const BlogPost38 = page(() => import('blog/gdpr-plan/index.mdx'))
const BlogPost39 = page(() => import('blog/freesewing-v3-1/index.mdx'))
const BlogPost40 = page(() => import('blog/freesewing-v2-7/index.mdx'))
const BlogPost41 = page(() => import('blog/freesewing-v2-1/index.mdx'))
const BlogPost42 = page(() => import('blog/freesewing-is-now-pay-what-you-want/index.mdx'))
const BlogPost43 = page(() => import('blog/freesewing-goes-jamstack/index.mdx'))
const BlogPost44 = page(() => import('blog/freesewing-2-21/index.mdx'))
const BlogPost45 = page(() => import('blog/freesewing-2-19/index.mdx'))
const BlogPost46 = page(() => import('blog/florent-flat-cap-beta/index.mdx'))
const BlogPost47 = page(() => import('blog/florence-face-mask/index.mdx'))
const BlogPost48 = page(() => import('blog/facemask-frenzy/index.mdx'))
const BlogPost49 = page(() => import('blog/email-spam-problems/index.mdx'))
const BlogPost50 = page(() => import('blog/email-breakdown-post-mortem/index.mdx'))
const BlogPost51 = page(() => import('blog/cornelius-cycling-breeches/index.mdx'))
const BlogPost52 = page(() => import('blog/core-v1-3-0-is-out/index.mdx'))
const BlogPost53 = page(() => import('blog/core-1-8-jaeger-across-back/index.mdx'))
const BlogPost54 = page(() => import('blog/claim-your-showcase-posts-for-eternal-glory/index.mdx'))
const BlogPost55 = page(() => import('blog/calling-all-patrons/index.mdx'))
const BlogPost56 = page(() => import('blog/bye-2020/index.mdx'))
const BlogPost57 = page(() => import('blog/breanna-measurements-sizes-in-2-2/index.mdx'))
const BlogPost58 = page(() => import('blog/benjamin-bow-tie-beta/index.mdx'))
const BlogPost59 = page(() => import('blog/bella-bodice-block/index.mdx'))
const BlogPost60 = page(() => import('blog/backend-vuln-202603/index.mdx'))
const BlogPost61 = page(() => import('blog/announcing-v4/index.mdx'))
const BlogPost62 = page(() => import('blog/announcing-v2/index.mdx'))
const BlogPost63 = page(() => import('blog/announcing-ursula/index.mdx'))
const BlogPost64 = page(() => import('blog/announcing-teagan/index.mdx'))
const BlogPost65 = page(() => import('blog/announcing-sven/index.mdx'))
const BlogPost66 = page(() => import('blog/announcing-shin/index.mdx'))
const BlogPost67 = page(() => import('blog/announcing-sandy/index.mdx'))
const BlogPost68 = page(() => import('blog/announcing-sabrina/index.mdx'))
const BlogPost69 = page(() => import('blog/announcing-penelope/index.mdx'))
const BlogPost70 = page(() => import('blog/announcing-hortensia/index.mdx'))
const BlogPost71 = page(() => import('blog/announcing-freesewing-v30/index.mdx'))
const BlogPost72 = page(() => import('blog/announcing-freesewing-social/index.mdx'))
const BlogPost73 = page(() => import('blog/announcing-freesewing-library/index.mdx'))
const BlogPost74 = page(() => import('blog/announcing-freesewing/index.mdx'))
const BlogPost75 = page(() => import('blog/announcing-forum/index.mdx'))
const BlogPost76 = page(() => import('blog/announcing-devon-jett-sarah-sunny/index.mdx'))
const BlogPost77 = page(() => import('blog/announcing-charlie/index.mdx'))
const BlogPost78 = page(() => import('blog/announcing-carlton-and-bent/index.mdx'))
const BlogPost79 = page(() => import('blog/announcing-carlita/index.mdx'))
const BlogPost80 = page(() => import('blog/annnouncing-yuri/index.mdx'))
const BlogPost81 = page(() => import('blog/all-contributors/index.mdx'))
const BlogPost82 = page(() => import('blog/albert-apron/index.mdx'))
const BlogPost83 = page(() => import('blog/a-call-for-help/index.mdx'))
const BlogPost84 = page(() => import('blog/2021-wrapup/index.mdx'))
const BlogPost85 = page(() => import('blog/2019-yearly-report/index.mdx'))
const BlogPost86 = page(() => import('blog/2-20-for-dolls/index.mdx'))
const ShowcasePost1 = page(() => import('showcase/zees-lunetius-lacerna/index.mdx'))
const ShowcasePost2 = page(() => import('showcase/yuri-by-its-designer/index.mdx'))
const ShowcasePost3 = page(() => import('showcase/yoga-set-by-paul/index.mdx'))
const ShowcasePost4 = page(() => import('showcase/yellow-button-simon/index.mdx'))
const ShowcasePost5 = page(() => import('showcase/xl-octoplushy-by-lasermonkey12/index.mdx'))
const ShowcasePost6 = page(() => import('showcase/woolen-wahid/index.mdx'))
const ShowcasePost7 = page(() => import('showcase/wonderful-waralees-by-tuesday/index.mdx'))
const ShowcasePost8 = page(() => import('showcase/wonder-woman-simon/index.mdx'))
const ShowcasePost9 = page(() => import('showcase/wonder-warrior-jacket/index.mdx'))
const ShowcasePost10 = page(
  () => import('showcase/who-can-resist-a-cuddly-shark-named-hi/index.mdx')
)
const ShowcasePost11 = page(() => import('showcase/white-satin-sophie/index.mdx'))
const ShowcasePost12 = page(() => import('showcase/watermelon-charlie-chinos/index.mdx'))
const ShowcasePost13 = page(
  () => import('showcase/waralees-by-moderndragon-featuring-a-fancy-seam-finish/index.mdx')
)
const ShowcasePost14 = page(() => import('showcase/waralees-by-gaelle/index.mdx'))
const ShowcasePost15 = page(() => import('showcase/waralee-wrap-pants-by-wouter/index.mdx'))
const ShowcasePost16 = page(() => import('showcase/waralee-with-pocket-by-nael/index.mdx'))
const ShowcasePost17 = page(() => import('showcase/waralee-shorts-by-space/index.mdx'))
const ShowcasePost18 = page(() => import('showcase/waralee-by-wouter/index.mdx'))
const ShowcasePost19 = page(() => import('showcase/walburga-the-wappenrock/index.mdx'))
const ShowcasePost20 = page(() => import('showcase/wahid-waistcoat-by-womp/index.mdx'))
const ShowcasePost21 = page(() => import('showcase/wahid-kaena/index.mdx'))
const ShowcasePost22 = page(() => import('showcase/wahid-jeroen/index.mdx'))
const ShowcasePost23 = page(() => import('showcase/wahid-in-dark-green/index.mdx'))
const ShowcasePost24 = page(() => import('showcase/wahid-grey-windowpane/index.mdx'))
const ShowcasePost25 = page(() => import('showcase/wahid-by-pho/index.mdx'))
const ShowcasePost26 = page(() => import('showcase/wahid-by-ogredandy/index.mdx'))
const ShowcasePost27 = page(() => import('showcase/wahid-by-minty/index.mdx'))
const ShowcasePost28 = page(() => import('showcase/wahid-by-adam/index.mdx'))
const ShowcasePost29 = page(() => import('showcase/ursulas-with-lace/index.mdx'))
const ShowcasePost30 = page(() => import('showcase/ursula-undies-by-cakeymcdoodle/index.mdx'))
const ShowcasePost31 = page(() => import('showcase/ursula-test-pairs/index.mdx'))
const ShowcasePost32 = page(() => import('showcase/ursula-by-starf/index.mdx'))
const ShowcasePost33 = page(() => import('showcase/ursula-by-karen/index.mdx'))
const ShowcasePost34 = page(() => import('showcase/ursula-and-bee/index.mdx'))
const ShowcasePost35 = page(() => import('showcase/two-tone-teagan/index.mdx'))
const ShowcasePost36 = page(
  () => import('showcase/two-short-sleeved-simons-by-lasermonkey12/index.mdx')
)
const ShowcasePost37 = page(() => import('showcase/two-non-binary-hi/index.mdx'))
const ShowcasePost38 = page(() => import('showcase/two-bruce-boxer-briefs/index.mdx'))
const ShowcasePost39 = page(() => import('showcase/tristan-tap-pants/index.mdx'))
const ShowcasePost40 = page(() => import('showcase/trayvon-tie-square/index.mdx'))
const ShowcasePost41 = page(() => import('showcase/trayvon-tie-by-aneconradie/index.mdx'))
const ShowcasePost42 = page(() => import('showcase/trans-octopus/index.mdx'))
const ShowcasePost43 = page(() => import('showcase/trans-hi-by-halbmoki/index.mdx'))
const ShowcasePost44 = page(
  () =>
    import(
      'showcase/trampoline-punk-a-punk-suit-made-from-a-trampoline-using-the-jaeger-jacket-and-charlie-chinos-patterns/index.mdx'
    )
)
const ShowcasePost45 = page(() => import('showcase/titan-by-deby/index.mdx'))
const ShowcasePost46 = page(() => import('showcase/tinysharks/index.mdx'))
const ShowcasePost47 = page(() => import('showcase/tight-aaron/index.mdx'))
const ShowcasePost48 = page(() => import('showcase/tiberius-the-tunica/index.mdx'))
const ShowcasePost49 = page(() => import('showcase/theo-jeroen/index.mdx'))
const ShowcasePost50 = page(() => import('showcase/theo-by-theodore/index.mdx'))
const ShowcasePost51 = page(() => import('showcase/the-first-devon/index.mdx'))
const ShowcasePost52 = page(() => import('showcase/the-bella-block-by-rockerkitten/index.mdx'))
const ShowcasePost53 = page(() => import('showcase/teagans-for-swimming/index.mdx'))
const ShowcasePost54 = page(() => import('showcase/teagan-karen/index.mdx'))
const ShowcasePost55 = page(() => import('showcase/teagan-by-karen/index.mdx'))
const ShowcasePost56 = page(() => import('showcase/teagan-by-daryl/index.mdx'))
const ShowcasePost57 = page(() => import('showcase/tartan-fu-mask/index.mdx'))
const ShowcasePost58 = page(() => import('showcase/tamiko-by-gaelle/index.mdx'))
const ShowcasePost59 = page(() => import('showcase/sven-nr3/index.mdx'))
const ShowcasePost60 = page(() => import('showcase/sven-nr2/index.mdx'))
const ShowcasePost61 = page(() => import('showcase/sven-nr1/index.mdx'))
const ShowcasePost62 = page(() => import('showcase/surprise-giant-hi-by-lasermonkey12/index.mdx'))
const ShowcasePost63 = page(() => import('showcase/suit/index.mdx'))
const ShowcasePost64 = page(() => import('showcase/stripey-teagan/index.mdx'))
const ShowcasePost65 = page(() => import('showcase/sterling42-wahid/index.mdx'))
const ShowcasePost66 = page(() => import('showcase/speckles-simon/index.mdx'))
const ShowcasePost67 = page(() => import('showcase/sophie-mockup-1/index.mdx'))
const ShowcasePost68 = page(() => import('showcase/sophie-dress-added-lace-details/index.mdx'))
const ShowcasePost69 = page(
  () => import('showcase/small-calico-skully-and-a-bit-of-a-pattern-test-too/index.mdx')
)
const ShowcasePost70 = page(() => import('showcase/sleeveless-simon-by-lasermonkey12/index.mdx'))
const ShowcasePost71 = page(() => import('showcase/simone-by-jackseye/index.mdx'))
const ShowcasePost72 = page(() => import('showcase/simone-by-gaelle/index.mdx'))
const ShowcasePost73 = page(() => import('showcase/simon-white-stripe/index.mdx'))
const ShowcasePost74 = page(() => import('showcase/simon-shirt-by-solstice/index.mdx'))
const ShowcasePost75 = page(() => import('showcase/simon-shirt-by-sewingdentist/index.mdx'))
const ShowcasePost76 = page(() => import('showcase/simon-on-snook/index.mdx'))
const ShowcasePost77 = page(() => import('showcase/simon-for-schorsch/index.mdx'))
const ShowcasePost78 = page(() => import('showcase/simon-by-stefan/index.mdx'))
const ShowcasePost79 = page(() => import('showcase/simon-by-sewandrew/index.mdx'))
const ShowcasePost80 = page(() => import('showcase/simon-by-ramoth/index.mdx'))
const ShowcasePost81 = page(() => import('showcase/simon-by-mick/index.mdx'))
const ShowcasePost82 = page(
  () => import('showcase/simon-by-lasermonkey12-feat-hand-sewn-buttonholes/index.mdx')
)
const ShowcasePost83 = page(() => import('showcase/simon-by-julian/index.mdx'))
const ShowcasePost84 = page(() => import('showcase/simon-by-deby/index.mdx'))
const ShowcasePost85 = page(() => import('showcase/simon-by-anna/index.mdx'))
const ShowcasePost86 = page(() => import('showcase/simon-by-alan/index.mdx'))
const ShowcasePost87 = page(() => import('showcase/simon-as-overshirt/index.mdx'))
const ShowcasePost88 = page(() => import('showcase/side-seams-overlocked/index.mdx'))
const ShowcasePost89 = page(() => import('showcase/shorts/index.mdx'))
const ShowcasePost90 = page(() => import('showcase/short-sleeve-short-leg-onyx-swimsuit/index.mdx'))
const ShowcasePost91 = page(() => import('showcase/short-sleeve-shelly-rash-guard/index.mdx'))
const ShowcasePost92 = page(() => import('showcase/second-newborn-octoplushie/index.mdx'))
const ShowcasePost93 = page(() => import('showcase/sebastiansew-paco-2/index.mdx'))
const ShowcasePost94 = page(() => import('showcase/sebastiansew-paco/index.mdx'))
const ShowcasePost95 = page(() => import('showcase/scifaeries-simon-shirt/index.mdx'))
const ShowcasePost96 = page(() => import('showcase/sandy-by-sunshine/index.mdx'))
const ShowcasePost97 = page(() => import('showcase/sandy-by-karin/index.mdx'))
const ShowcasePost98 = page(() => import('showcase/sandy-by-jv/index.mdx'))
const ShowcasePost99 = page(() => import('showcase/sandy-by-anneke/index.mdx'))
const ShowcasePost100 = page(() => import('showcase/sandy-by-adam/index.mdx'))
const ShowcasePost101 = page(() => import('showcase/sample-wahid/index.mdx'))
const ShowcasePost102 = page(
  () =>
    import(
      'showcase/sabrina-sports-bra-default-settings-viscoes-spandex-fabric-sewn-overlocker-burrito-method/index.mdx'
    )
)
const ShowcasePost103 = page(() => import('showcase/rowans-leaf-print-florence/index.mdx'))
const ShowcasePost104 = page(() => import('showcase/rowan-reversible-florence/index.mdx'))
const ShowcasePost105 = page(() => import('showcase/rostic-wahid/index.mdx'))
const ShowcasePost106 = page(() => import('showcase/rose-jaeger/index.mdx'))
const ShowcasePost107 = page(
  () => import('showcase/rockerkittens-simone-muslin-with-a-few-modifications/index.mdx')
)
const ShowcasePost108 = page(() => import('showcase/ricos-sven/index.mdx'))
const ShowcasePost109 = page(() => import('showcase/ricos-huey/index.mdx'))
const ShowcasePost110 = page(
  () => import('showcase/reversible-wahid-waistcoat-for-toddler/index.mdx')
)
const ShowcasePost111 = page(() => import('showcase/redblaquegolden-simon-sandy/index.mdx'))
const ShowcasePost112 = page(() => import('showcase/red-theo/index.mdx'))
const ShowcasePost113 = page(() => import('showcase/red-button-simon/index.mdx'))
const ShowcasePost114 = page(() => import('showcase/ramoth-simon-flannel/index.mdx'))
const ShowcasePost115 = page(() => import('showcase/ramoth-short-sleeve-simon/index.mdx'))
const ShowcasePost116 = page(() => import('showcase/ramoth-cathrin-corset/index.mdx'))
const ShowcasePost117 = page(() => import('showcase/quilted-jersey-huey/index.mdx'))
const ShowcasePost118 = page(() => import('showcase/quentin-carlita/index.mdx'))
const ShowcasePost119 = page(() => import('showcase/pyjama-paco-by-gaelle/index.mdx'))
const ShowcasePost120 = page(() => import('showcase/purple-huey/index.mdx'))
const ShowcasePost121 = page(() => import('showcase/purple-bruce/index.mdx'))
const ShowcasePost122 = page(() => import('showcase/printed-charlies-by-william/index.mdx'))
const ShowcasePost123 = page(() => import('showcase/pregnant-lady-penelope/index.mdx'))
const ShowcasePost124 = page(() => import('showcase/pirate-bruce/index.mdx'))
const ShowcasePost125 = page(() => import('showcase/patterned-silk-sophie/index.mdx'))
const ShowcasePost126 = page(() => import('showcase/patchwork-leather-wahid/index.mdx'))
const ShowcasePost127 = page(() => import('showcase/paco-pj-shorts/index.mdx'))
const ShowcasePost128 = page(() => import('showcase/paco-by-stefan/index.mdx'))
const ShowcasePost129 = page(() => import('showcase/paco-by-karen/index.mdx'))
const ShowcasePost130 = page(() => import('showcase/paco-by-joost/index.mdx'))
const ShowcasePost131 = page(
  () => import('showcase/packer-pocket-bruce-by-nael-with-mini-tutorial/index.mdx')
)
const ShowcasePost132 = page(() => import('showcase/outfit-wahid-theo-simon-by-paul/index.mdx'))
const ShowcasePost133 = page(() => import('showcase/outfit-wahid-theo-florent-by-paul/index.mdx'))
const ShowcasePost134 = page(() => import('showcase/onyx-full-body-unisuit/index.mdx'))
const ShowcasePost135 = page(() => import('showcase/onyx-by-thrunic/index.mdx'))
const ShowcasePost136 = page(() => import('showcase/onyx-arica/index.mdx'))
const ShowcasePost137 = page(() => import('showcase/octopus-variant-octoplushy/index.mdx'))
const ShowcasePost138 = page(() => import('showcase/octoplushie-newborn/index.mdx'))
const ShowcasePost139 = page(() => import('showcase/nsfw-bruce/index.mdx'))
const ShowcasePost140 = page(
  () => import('showcase/noble-based-evening-gown-with-sweetheart-neckline/index.mdx')
)
const ShowcasePost141 = page(
  () => import('showcase/no-waistband-cornelius-cycling-breeches/index.mdx')
)
const ShowcasePost142 = page(() => import('showcase/nani-hugo/index.mdx'))
const ShowcasePost143 = page(() => import('showcase/my-try-hi-shark-pattern/index.mdx'))
const ShowcasePost144 = page(() => import('showcase/my-fisrt-sewing-project/index.mdx'))
const ShowcasePost145 = page(() => import('showcase/more-wahid-by-adam/index.mdx'))
const ShowcasePost146 = page(() => import('showcase/more-shin-swim-shorts/index.mdx'))
const ShowcasePost147 = page(() => import('showcase/modified-tamiko-nursing-cover/index.mdx'))
const ShowcasePost148 = page(() => import('showcase/minthaj-next-his-brother/index.mdx'))
const ShowcasePost149 = page(() => import('showcase/minoan-jett/index.mdx'))
const ShowcasePost150 = page(() => import('showcase/mini-shin-swim-trunks/index.mdx'))
const ShowcasePost151 = page(() => import('showcase/mid-weight-devon/index.mdx'))
const ShowcasePost152 = page(() => import('showcase/microhi/index.mdx'))
const ShowcasePost153 = page(
  () => import('showcase/mermaid-scale-print-waralees-by-magicantace/index.mdx')
)
const ShowcasePost154 = page(() => import('showcase/meine-erste-badehose/index.mdx'))
const ShowcasePost155 = page(() => import('showcase/meet-octoplushy/index.mdx'))
const ShowcasePost156 = page(() => import('showcase/matching-simon/index.mdx'))
const ShowcasePost157 = page(() => import('showcase/matching-florents/index.mdx'))
const ShowcasePost158 = page(() => import('showcase/mark-wears-simon/index.mdx'))
const ShowcasePost159 = page(() => import('showcase/magicantace-breanna-sandy/index.mdx'))
const ShowcasePost160 = page(() => import('showcase/lunetius-walburga-tiberius-ensemble/index.mdx'))
const ShowcasePost161 = page(() => import('showcase/lunetius-the-lacerna/index.mdx'))
const ShowcasePost162 = page(
  () => import('showcase/lumira-leggings-with-cycling-chamois/index.mdx')
)
const ShowcasePost163 = page(() => import('showcase/lucy-by-xhex/index.mdx'))
const ShowcasePost164 = page(() => import('showcase/lower-rise-ursula/index.mdx'))
const ShowcasePost165 = page(() => import('showcase/linnen-theo/index.mdx'))
const ShowcasePost166 = page(() => import('showcase/linnen-jaeger-by-paul/index.mdx'))
const ShowcasePost167 = page(() => import('showcase/lightweight-waralees-for-summer/index.mdx'))
const ShowcasePost168 = page(() => import('showcase/liberty-trayvon/index.mdx'))
const ShowcasePost169 = page(() => import('showcase/latex-ursulas/index.mdx'))
const ShowcasePost170 = page(() => import('showcase/lasermonkeys-modded-bruces/index.mdx'))
const ShowcasePost171 = page(() => import('showcase/just-peachy-shin-bee/index.mdx'))
const ShowcasePost172 = page(() => import('showcase/just-another-simon-shirt/index.mdx'))
const ShowcasePost173 = page(() => import('showcase/joosts-most-recent-simon/index.mdx'))
const ShowcasePost174 = page(() => import('showcase/johnnygaijins-simon-shirt/index.mdx'))
const ShowcasePost175 = page(() => import('showcase/jaeger-by-roberta/index.mdx'))
const ShowcasePost176 = page(() => import('showcase/incidentally-mine/index.mdx'))
const ShowcasePost177 = page(() => import('showcase/i-used-a-delicate-fabric-/index.mdx'))
const ShowcasePost178 = page(() => import('showcase/husband-hugo/index.mdx'))
const ShowcasePost179 = page(() => import('showcase/hugo-with-cats/index.mdx'))
const ShowcasePost180 = page(() => import('showcase/hugo-teagan-mashup/index.mdx'))
const ShowcasePost181 = page(() => import('showcase/hugo-saul/index.mdx'))
const ShowcasePost182 = page(() => import('showcase/hugo-by-lainey/index.mdx'))
const ShowcasePost183 = page(() => import('showcase/hugo-by-karin/index.mdx'))
const ShowcasePost184 = page(() => import('showcase/hugo-by-hellgy-shuttlecock/index.mdx'))
const ShowcasePost185 = page(() => import('showcase/hugo-by-gaelle/index.mdx'))
const ShowcasePost186 = page(() => import('showcase/hugo-by-alan/index.mdx'))
const ShowcasePost187 = page(() => import('showcase/huey-by-paul/index.mdx'))
const ShowcasePost188 = page(() => import('showcase/huey-by-minty/index.mdx'))
const ShowcasePost189 = page(() => import('showcase/huey-by-hellgy-dinosaurs/index.mdx'))
const ShowcasePost190 = page(() => import('showcase/houseoflief-lucy/index.mdx'))
const ShowcasePost191 = page(() => import('showcase/hortensia-by-wouter/index.mdx'))
const ShowcasePost192 = page(() => import('showcase/hortensia-by-saber/index.mdx'))
const ShowcasePost193 = page(() => import('showcase/holmes-wool/index.mdx'))
const ShowcasePost194 = page(() => import('showcase/high-vis-yuri/index.mdx'))
const ShowcasePost195 = page(() => import('showcase/hi-the-shark-has-our-hearts/index.mdx'))
const ShowcasePost196 = page(() => import('showcase/hi-by-nisaea/index.mdx'))
const ShowcasePost197 = page(() => import('showcase/hi-by-halbmoki/index.mdx'))
const ShowcasePost198 = page(() => import('showcase/hi-by-gaelle/index.mdx'))
const ShowcasePost199 = page(() => import('showcase/hi-by-amelie/index.mdx'))
const ShowcasePost200 = page(() => import('showcase/hellgys-hugo-hoodie/index.mdx'))
const ShowcasePost201 = page(
  () => import('showcase/hand-stitched-teagans-by-vili-with-explanation-of-the-stitches/index.mdx')
)
const ShowcasePost202 = page(() => import('showcase/hand-sewn-test-of-florence/index.mdx'))
const ShowcasePost203 = page(() => import('showcase/guin-gingham-simon/index.mdx'))
const ShowcasePost204 = page(() => import('showcase/gronhaj/index.mdx'))
const ShowcasePost205 = page(() => import('showcase/grey-sven/index.mdx'))
const ShowcasePost206 = page(() => import('showcase/green-wahid/index.mdx'))
const ShowcasePost207 = page(() => import('showcase/green-charlie-wahid/index.mdx'))
const ShowcasePost208 = page(() => import('showcase/green-cathrin/index.mdx'))
const ShowcasePost209 = page(() => import('showcase/gender-euphoric-bruces/index.mdx'))
const ShowcasePost210 = page(() => import('showcase/frilly-paco/index.mdx'))
const ShowcasePost211 = page(() => import('showcase/french-terry-sven/index.mdx'))
const ShowcasePost212 = page(() => import('showcase/foxy-sven/index.mdx'))
const ShowcasePost213 = page(
  () => import('showcase/four-versions-of-otis-and-a-bonus-bob/index.mdx')
)
const ShowcasePost214 = page(
  () => import('showcase/four-more-bruce-boxers-for-an-nb-kid/index.mdx')
)
const ShowcasePost215 = page(() => import('showcase/formal-aaron/index.mdx'))
const ShowcasePost216 = page(() => import('showcase/fluffhaj/index.mdx'))
const ShowcasePost217 = page(() => import('showcase/flowery-hawaiian-simon/index.mdx'))
const ShowcasePost218 = page(
  () => import('showcase/florent-lined-with-lasermonkey12s-favorite-dr-seuss-book/index.mdx')
)
const ShowcasePost219 = page(() => import('showcase/florent-cap-by-ferdi/index.mdx'))
const ShowcasePost220 = page(() => import('showcase/florent-by-wouter/index.mdx'))
const ShowcasePost221 = page(() => import('showcase/florent-by-wim/index.mdx'))
const ShowcasePost222 = page(() => import('showcase/florent-by-michele/index.mdx'))
const ShowcasePost223 = page(() => import('showcase/florent-by-enno/index.mdx'))
const ShowcasePost224 = page(() => import('showcase/florent-by-elske/index.mdx'))
const ShowcasePost225 = page(() => import('showcase/florent-by-alexandre/index.mdx'))
const ShowcasePost226 = page(() => import('showcase/florent-by-alberto/index.mdx'))
const ShowcasePost227 = page(() => import('showcase/florence-jv/index.mdx'))
const ShowcasePost228 = page(() => import('showcase/florence/index.mdx'))
const ShowcasePost229 = page(() => import('showcase/floral-wahid/index.mdx'))
const ShowcasePost230 = page(() => import('showcase/floral-camoflaged-charlie-chinos/index.mdx'))
const ShowcasePost231 = page(
  () => import('showcase/floral-bruce-boxer-briefs-by-william/index.mdx')
)
const ShowcasePost232 = page(() => import('showcase/floral-aaron/index.mdx'))
const ShowcasePost233 = page(() => import('showcase/flat-front-bruces/index.mdx'))
const ShowcasePost234 = page(() => import('showcase/first-version-dona-simone/index.mdx'))
const ShowcasePost235 = page(() => import('showcase/first-crux/index.mdx'))
const ShowcasePost236 = page(() => import('showcase/fintastic-simon/index.mdx'))
const ShowcasePost237 = page(() => import('showcase/fighter-hoodie/index.mdx'))
const ShowcasePost238 = page(() => import('showcase/fifis-second-simone/index.mdx'))
const ShowcasePost239 = page(() => import('showcase/fifis-paco-pjs/index.mdx'))
const ShowcasePost240 = page(() => import('showcase/fifi-simone/index.mdx'))
const ShowcasePost241 = page(() => import('showcase/ferdis-first-simon-shirt/index.mdx'))
const ShowcasePost242 = page(() => import('showcase/fantastic-four-hugo/index.mdx'))
const ShowcasePost243 = page(() => import('showcase/embroidered-opal-shortalls/index.mdx'))
const ShowcasePost244 = page(() => import('showcase/ellafay-simon-shirt/index.mdx'))
const ShowcasePost245 = page(() => import('showcase/duvet-trousers-ahoy/index.mdx'))
const ShowcasePost246 = page(() => import('showcase/drop-shoulder-sven/index.mdx'))
const ShowcasePost247 = page(() => import('showcase/doll-waralee-pants/index.mdx'))
const ShowcasePost248 = page(() => import('showcase/doll-simone/index.mdx'))
const ShowcasePost249 = page(() => import('showcase/doll-hugo/index.mdx'))
const ShowcasePost250 = page(() => import('showcase/doll-cathrin/index.mdx'))
const ShowcasePost251 = page(() => import('showcase/diana-by-deby/index.mdx'))
const ShowcasePost252 = page(() => import('showcase/denim-vest-devon-jacket/index.mdx'))
const ShowcasePost253 = page(() => import('showcase/denim-florant/index.mdx'))
const ShowcasePost254 = page(() => import('showcase/danyuljohnson-wahid-benjamin/index.mdx'))
const ShowcasePost255 = page(() => import('showcase/crux-for-my-daughter/index.mdx'))
const ShowcasePost256 = page(() => import('showcase/creos-bella-body-block-with-tweaks/index.mdx'))
const ShowcasePost257 = page(() => import('showcase/corset-using-repurposed-denim/index.mdx'))
const ShowcasePost258 = page(() => import('showcase/cornelius-by-wouter/index.mdx'))
const ShowcasePost259 = page(() => import('showcase/cornelius-by-drew/index.mdx'))
const ShowcasePost260 = page(() => import('showcase/cornelius-by-atightshipwreck/index.mdx'))
const ShowcasePost261 = page(() => import('showcase/corduroy-theo/index.mdx'))
const ShowcasePost262 = page(() => import('showcase/comixminx-shins/index.mdx'))
const ShowcasePost263 = page(() => import('showcase/colorful-hi-by-zag/index.mdx'))
const ShowcasePost264 = page(
  () => import('showcase/climbing-pants-for-my-climbing-buddy/index.mdx')
)
const ShowcasePost265 = page(() => import('showcase/claire-does-sven/index.mdx'))
const ShowcasePost266 = page(() => import('showcase/charlie-shorts/index.mdx'))
const ShowcasePost267 = page(() => import('showcase/charlie-on-sorcha/index.mdx'))
const ShowcasePost268 = page(
  () => import('showcase/charlie-for-a-young-man-finding-his-fashion-sense/index.mdx')
)
const ShowcasePost269 = page(() => import('showcase/charlie-florent-benjamin-by-elske/index.mdx'))
const ShowcasePost270 = page(() => import('showcase/charlie-by-karen/index.mdx'))
const ShowcasePost271 = page(() => import('showcase/charlie-by-joost-2/index.mdx'))
const ShowcasePost272 = page(() => import('showcase/charlie-by-joost/index.mdx'))
const ShowcasePost273 = page(() => import('showcase/charlie-by-bob/index.mdx'))
const ShowcasePost274 = page(() => import('showcase/celestial-jett/index.mdx'))
const ShowcasePost275 = page(() => import('showcase/casual-pink-simon/index.mdx'))
const ShowcasePost276 = page(() => import('showcase/carlton-coat-by-sewingdentist/index.mdx'))
const ShowcasePost277 = page(() => import('showcase/carlton-coat/index.mdx'))
const ShowcasePost278 = page(() => import('showcase/carlton-by-sanulleh/index.mdx'))
const ShowcasePost279 = page(() => import('showcase/carlton-by-rudy/index.mdx'))
const ShowcasePost280 = page(() => import('showcase/carlton-by-em/index.mdx'))
const ShowcasePost281 = page(() => import('showcase/carlton-by-charlotte/index.mdx'))
const ShowcasePost282 = page(() => import('showcase/carlton-by-boris/index.mdx'))
const ShowcasePost283 = page(() => import('showcase/burgundy-florent/index.mdx'))
const ShowcasePost284 = page(() => import('showcase/bulbasaur-huey/index.mdx'))
const ShowcasePost285 = page(() => import('showcase/bruces-by-paul/index.mdx'))
const ShowcasePost286 = page(
  () => import('showcase/bruce-with-a-flat-front-and-lengthened-legs/index.mdx')
)
const ShowcasePost287 = page(() => import('showcase/bruce-three-pack/index.mdx'))
const ShowcasePost288 = page(() => import('showcase/bruce-on-doll/index.mdx'))
const ShowcasePost289 = page(() => import('showcase/bruce-included/index.mdx'))
const ShowcasePost290 = page(() => import('showcase/bruce-by-william/index.mdx'))
const ShowcasePost291 = page(() => import('showcase/bruce-by-victoria/index.mdx'))
const ShowcasePost292 = page(() => import('showcase/bruce-by-ferdi/index.mdx'))
const ShowcasePost293 = page(() => import('showcase/bruce-by-clolimb/index.mdx'))
const ShowcasePost294 = page(() => import('showcase/bruce-by-bjeppson/index.mdx'))
const ShowcasePost295 = page(() => import('showcase/bruce-boxer-briefs-by-gaelle/index.mdx'))
const ShowcasePost296 = page(() => import('showcase/bruce-and-aaron-set-by-ogredandy/index.mdx'))
const ShowcasePost297 = page(() => import('showcase/brown-geometric-simon/index.mdx'))
const ShowcasePost298 = page(() => import('showcase/brian-by-stefan-4/index.mdx'))
const ShowcasePost299 = page(() => import('showcase/brian-by-stefan-3/index.mdx'))
const ShowcasePost300 = page(() => import('showcase/brian-by-stefan-2/index.mdx'))
const ShowcasePost301 = page(() => import('showcase/brian-by-stefan-1/index.mdx'))
const ShowcasePost302 = page(() => import('showcase/brian-by-eric/index.mdx'))
const ShowcasePost303 = page(() => import('showcase/breanna-dress-by-andrea-cretu/index.mdx'))
const ShowcasePost304 = page(() => import('showcase/brazenedminstrel-double-ws/index.mdx'))
const ShowcasePost305 = page(() => import('showcase/bound-wahid/index.mdx'))
const ShowcasePost306 = page(() => import('showcase/bob3000-chore-coat/index.mdx'))
const ShowcasePost307 = page(() => import('showcase/bob-bibs-by-duck/index.mdx'))
const ShowcasePost308 = page(() => import('showcase/blue-wahid-by-bjeppson/index.mdx'))
const ShowcasePost309 = page(() => import('showcase/blue-theo/index.mdx'))
const ShowcasePost310 = page(() => import('showcase/blue-simon/index.mdx'))
const ShowcasePost311 = page(() => import('showcase/blue-geometric-simon/index.mdx'))
const ShowcasePost312 = page(
  () => import('showcase/blouse-without-collar-in-cotton-batik-fabric/index.mdx')
)
const ShowcasePost313 = page(() => import('showcase/bleach-dyed-bruce/index.mdx'))
const ShowcasePost314 = page(() => import('showcase/black-hugo/index.mdx'))
const ShowcasePost315 = page(() => import('showcase/black-bruce/index.mdx'))
const ShowcasePost316 = page(() => import('showcase/bibi/index.mdx'))
const ShowcasePost317 = page(() => import('showcase/benjamin-by-rika/index.mdx'))
const ShowcasePost318 = page(() => import('showcase/benjamin-by-anto/index.mdx'))
const ShowcasePost319 = page(() => import('showcase/bella-sandy-by-ts/index.mdx'))
const ShowcasePost320 = page(() => import('showcase/bella-by-karen/index.mdx'))
const ShowcasePost321 = page(() => import('showcase/bella-by-deby/index.mdx'))
const ShowcasePost322 = page(() => import('showcase/bella-by-bumblebunch/index.mdx'))
const ShowcasePost323 = page(() => import('showcase/bella-block/index.mdx'))
const ShowcasePost324 = page(() => import('showcase/bee-teagan/index.mdx'))
const ShowcasePost325 = page(() => import('showcase/bee-by-ts/index.mdx'))
const ShowcasePost326 = page(() => import('showcase/baby-sven-sweatshirt/index.mdx'))
const ShowcasePost327 = page(() => import('showcase/baby-paco-pants/index.mdx'))
const ShowcasePost328 = page(() => import('showcase/audreyyy-teagan-titan/index.mdx'))
const ShowcasePost329 = page(() => import('showcase/aorions-first-short-sleeve-simon/index.mdx'))
const ShowcasePost330 = page(() => import('showcase/aorion-diana/index.mdx'))
const ShowcasePost331 = page(() => import('showcase/another-splendid-simon/index.mdx'))
const ShowcasePost332 = page(() => import('showcase/another-day-another-bruce/index.mdx'))
const ShowcasePost333 = page(() => import('showcase/anora-bee/index.mdx'))
const ShowcasePost334 = page(() => import('showcase/anneke-huey-grey/index.mdx'))
const ShowcasePost335 = page(() => import('showcase/anneke-huey-black/index.mdx'))
const ShowcasePost336 = page(() => import('showcase/anneke-huey/index.mdx'))
const ShowcasePost337 = page(() => import('showcase/anchor-simon/index.mdx'))
const ShowcasePost338 = page(
  () => import('showcase/an-otter-ly-delightful-sven-sweatshirt/index.mdx')
)
const ShowcasePost339 = page(
  () => import('showcase/an-initial-sample-of-aaron-for-comixminxs-kid/index.mdx')
)
const ShowcasePost340 = page(() => import('showcase/an-early-uma/index.mdx'))
const ShowcasePost341 = page(() => import('showcase/an-early-bee-bikini-top/index.mdx'))
const ShowcasePost342 = page(
  () => import('showcase/an-aaron-undershirt-by-lasermonkey12/index.mdx')
)
const ShowcasePost343 = page(() => import('showcase/albert-by-wouter/index.mdx'))
const ShowcasePost344 = page(() => import('showcase/albert-apron-from-old-dyed-curtains/index.mdx'))
const ShowcasePost345 = page(() => import('showcase/albert-apron-by-saber007s-son/index.mdx'))
const ShowcasePost346 = page(() => import('showcase/albert-apron-by-links147/index.mdx'))
const ShowcasePost347 = page(() => import('showcase/albert-apron-by-brady376/index.mdx'))
const ShowcasePost348 = page(() => import('showcase/airline-blanket-sven/index.mdx'))
const ShowcasePost349 = page(
  () => import('showcase/aaron-on-a-not-me-sized-dress-form-by-braveness23/index.mdx')
)
const ShowcasePost350 = page(() => import('showcase/aaron-dress-by-ts/index.mdx'))
const ShowcasePost351 = page(() => import('showcase/aaron-by-joost/index.mdx'))
const ShowcasePost352 = page(() => import('showcase/aaron-a-shirt-by-pecatrix/index.mdx'))
const ShowcasePost353 = page(() => import('showcase/aaron-a-shirt-by-gaelle/index.mdx'))
const ShowcasePost354 = page(() => import('showcase/a-wearable-sandy-muslin/index.mdx'))
const ShowcasePost355 = page(() => import('showcase/a-warm-weather-pair-of-waralees/index.mdx'))
const ShowcasePost356 = page(() => import('showcase/a-very-modified-yuri/index.mdx'))
const ShowcasePost357 = page(
  () => import('showcase/a-top-based-on-sven-with-the-hood-of-hugo/index.mdx')
)
const ShowcasePost358 = page(() => import('showcase/a-tiny-albert-apron/index.mdx'))
const ShowcasePost359 = page(() => import('showcase/a-tamiko-top/index.mdx'))
const ShowcasePost360 = page(() => import('showcase/a-sturdy-albert-apron-by-ojensen/index.mdx'))
const ShowcasePost361 = page(() => import('showcase/a-squid-friend-for-octopus/index.mdx'))
const ShowcasePost362 = page(
  () => import('showcase/a-simone-sandy-mashup-with-a-handkerchief-hem-by-rockerkitten/index.mdx')
)
const ShowcasePost363 = page(() => import('showcase/a-shortened-penelope/index.mdx'))
const ShowcasePost364 = page(
  () => import('showcase/a-short-sleeved-simon-with-bonus-charlie-and-florent/index.mdx')
)
const ShowcasePost365 = page(() => import('showcase/a-short-sleeved-simon-by-carcface/index.mdx'))
const ShowcasePost366 = page(
  () => import('showcase/a-noble-top-for-the-renaissance-festival/index.mdx')
)
const ShowcasePost367 = page(() => import('showcase/a-modified-holmes/index.mdx'))
const ShowcasePost368 = page(
  () => import('showcase/a-mock-up-of-titan-with-the-fit-to-knee-option-enabled/index.mdx')
)
const ShowcasePost369 = page(() => import('showcase/a-mini-hi-with-embroidered-eyes/index.mdx'))
const ShowcasePost370 = page(
  () => import('showcase/a-lovely-reversible-tristan-top-by-paula/index.mdx')
)
const ShowcasePost371 = page(() => import('showcase/a-lovely-lucy/index.mdx'))
const ShowcasePost372 = page(
  () => import('showcase/a-lined-tristan-top-with-front-lacing/index.mdx')
)
const ShowcasePost373 = page(() => import('showcase/a-jersey-huey-hoodie/index.mdx'))
const ShowcasePost374 = page(() => import('showcase/a-jaeger-and-charlie-set/index.mdx'))
const ShowcasePost375 = page(() => import('showcase/a-handsome-simon-by-ogredandy/index.mdx'))
const ShowcasePost376 = page(
  () => import('showcase/a-full-body-onyx-swimsuit-with-swim-skirt/index.mdx')
)
const ShowcasePost377 = page(() => import('showcase/a-flat-fronted-bruce/index.mdx'))
const ShowcasePost378 = page(
  () => import('showcase/a-fantastic-outfit-featuring-teagan-simon-and-cornelius/index.mdx')
)
const ShowcasePost379 = page(
  () => import('showcase/a-dinosaur-themed-aaron-with-some-customizations/index.mdx')
)
const ShowcasePost380 = page(
  () => import('showcase/a-delightfully-drapey-teagan-by-lasermonkey12/index.mdx')
)
const ShowcasePost381 = page(() => import('showcase/a-dapper-man-in-dark-wool/index.mdx'))
const ShowcasePost382 = page(
  () => import('showcase/a-couple-short-sleeved-simons-by-laser/index.mdx')
)
const ShowcasePost383 = page(
  () => import('showcase/a-charming-small-lucy-by-moderndragon/index.mdx')
)
const ShowcasePost384 = page(() => import('showcase/a-casual-test-of-noble/index.mdx'))
const ShowcasePost385 = page(() => import('showcase/3d-skully/index.mdx'))
const ShowcasePost386 = page(
  () => import('showcase/100percent-full-sandy-by-lasermonkey12/index.mdx')
)
const NewsletterPost1 = page(() => import('newsletter/2026q2/index.mdx'))
const NewsletterPost2 = page(() => import('newsletter/2026q1/index.mdx'))
const NewsletterPost3 = page(() => import('newsletter/2025q4/index.mdx'))
const NewsletterPost4 = page(() => import('newsletter/2025q3/index.mdx'))
const NewsletterPost5 = page(() => import('newsletter/2025q2/index.mdx'))
const NewsletterPost6 = page(() => import('newsletter/2025q1/index.mdx'))
const NewsletterPost7 = page(() => import('newsletter/2024q4/index.mdx'))
const NewsletterPost8 = page(() => import('newsletter/2024q3/index.mdx'))
const NewsletterPost9 = page(() => import('newsletter/2024q2/index.mdx'))
const NewsletterPost10 = page(() => import('newsletter/2024q1/index.mdx'))
const NewsletterPost11 = page(() => import('newsletter/2023q4/index.mdx'))
const NewsletterPost12 = page(() => import('newsletter/2023q3/index.mdx'))
const NewsletterPost13 = page(() => import('newsletter/2023q2/index.mdx'))
const NewsletterPost14 = page(() => import('newsletter/2023q1/index.mdx'))
const NewsletterPost15 = page(() => import('newsletter/2022q4/index.mdx'))
const NewsletterPost16 = page(() => import('newsletter/2022q3/index.mdx'))
const NewsletterPost17 = page(() => import('newsletter/2022q2/index.mdx'))
const NewsletterPost18 = page(() => import('newsletter/2022q1/index.mdx'))
const NewsletterPost19 = page(() => import('newsletter/2021q4/index.mdx'))
const NewsletterPost20 = page(() => import('newsletter/2021q3/index.mdx'))
const NewsletterPost21 = page(() => import('newsletter/2021q2/index.mdx'))

// Auto-generated Routes
export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        {/* Home & misc */}
        <Route path="/" element={<HomePage />} />
        <Route path="/theme" element={<ThemePage />} />
        {/* Index pages for posts of various types */}
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route path="/newsletter" element={<NewsletterPage />} />
        {/* designs */}
        <Route
          path="/designs"
          element={
            <PageWrapper title="Designs" Icon={DesignIcon} wide>
              <DesignsPage />
            </PageWrapper>
          }
        />
        <Route path="/designs/aaron" element={<DesignPageAaron />} />
        <Route path="/designs/albert" element={<DesignPageAlbert />} />
        <Route path="/designs/ashley" element={<DesignPageAshley />} />
        <Route path="/designs/bee" element={<DesignPageBee />} />
        <Route path="/designs/bella" element={<DesignPageBella />} />
        <Route path="/designs/benjamin" element={<DesignPageBenjamin />} />
        <Route path="/designs/bent" element={<DesignPageBent />} />
        <Route path="/designs/bibi" element={<DesignPageBibi />} />
        <Route path="/designs/bob" element={<DesignPageBob />} />
        <Route path="/designs/breanna" element={<DesignPageBreanna />} />
        <Route path="/designs/brian" element={<DesignPageBrian />} />
        <Route path="/designs/bruce" element={<DesignPageBruce />} />
        <Route path="/designs/carlita" element={<DesignPageCarlita />} />
        <Route path="/designs/carlton" element={<DesignPageCarlton />} />
        <Route path="/designs/cathrin" element={<DesignPageCathrin />} />
        <Route path="/designs/charlie" element={<DesignPageCharlie />} />
        <Route path="/designs/cornelius" element={<DesignPageCornelius />} />
        <Route path="/designs/crux" element={<DesignPageCrux />} />
        <Route path="/designs/devon" element={<DesignPageDevon />} />
        <Route path="/designs/diana" element={<DesignPageDiana />} />
        <Route path="/designs/florence" element={<DesignPageFlorence />} />
        <Route path="/designs/florent" element={<DesignPageFlorent />} />
        <Route path="/designs/gozer" element={<DesignPageGozer />} />
        <Route path="/designs/hi" element={<DesignPageHi />} />
        <Route path="/designs/holmes" element={<DesignPageHolmes />} />
        <Route path="/designs/hortensia" element={<DesignPageHortensia />} />
        <Route path="/designs/huey" element={<DesignPageHuey />} />
        <Route path="/designs/hugo" element={<DesignPageHugo />} />
        <Route path="/designs/jaeger" element={<DesignPageJaeger />} />
        <Route path="/designs/jane" element={<DesignPageJane />} />
        <Route path="/designs/jett" element={<DesignPageJett />} />
        <Route path="/designs/library" element={<DesignPageLibrary />} />
        <Route path="/designs/lily" element={<DesignPageLily />} />
        <Route path="/designs/lucy" element={<DesignPageLucy />} />
        <Route path="/designs/lumina" element={<DesignPageLumina />} />
        <Route path="/designs/lumira" element={<DesignPageLumira />} />
        <Route path="/designs/lunetius" element={<DesignPageLunetius />} />
        <Route path="/designs/noble" element={<DesignPageNoble />} />
        <Route path="/designs/octoplushy" element={<DesignPageOctoplushy />} />
        <Route path="/designs/onyx" element={<DesignPageOnyx />} />
        <Route path="/designs/opal" element={<DesignPageOpal />} />
        <Route path="/designs/otis" element={<DesignPageOtis />} />
        <Route path="/designs/paco" element={<DesignPagePaco />} />
        <Route path="/designs/penelope" element={<DesignPagePenelope />} />
        <Route path="/designs/percy" element={<DesignPagePercy />} />
        <Route path="/designs/sabrina" element={<DesignPageSabrina />} />
        <Route path="/designs/sandy" element={<DesignPageSandy />} />
        <Route path="/designs/sarah" element={<DesignPageSarah />} />
        <Route path="/designs/shale" element={<DesignPageShale />} />
        <Route path="/designs/shelly" element={<DesignPageShelly />} />
        <Route path="/designs/shin" element={<DesignPageShin />} />
        <Route path="/designs/simon" element={<DesignPageSimon />} />
        <Route path="/designs/simone" element={<DesignPageSimone />} />
        <Route path="/designs/skully" element={<DesignPageSkully />} />
        <Route path="/designs/sophie" element={<DesignPageSophie />} />
        <Route path="/designs/sunny" element={<DesignPageSunny />} />
        <Route path="/designs/sven" element={<DesignPageSven />} />
        <Route path="/designs/tamiko" element={<DesignPageTamiko />} />
        <Route path="/designs/teagan" element={<DesignPageTeagan />} />
        <Route path="/designs/tiberius" element={<DesignPageTiberius />} />
        <Route path="/designs/titan" element={<DesignPageTitan />} />
        <Route path="/designs/trayvon" element={<DesignPageTrayvon />} />
        <Route path="/designs/tristan" element={<DesignPageTristan />} />
        <Route path="/designs/uma" element={<DesignPageUma />} />
        <Route path="/designs/umbra" element={<DesignPageUmbra />} />
        <Route path="/designs/wahid" element={<DesignPageWahid />} />
        <Route path="/designs/walburga" element={<DesignPageWalburga />} />
        <Route path="/designs/waralee" element={<DesignPageWaralee />} />
        <Route path="/designs/yuri" element={<DesignPageYuri />} />
        <Route
          path="/blog/welcome-to-freesewining-3"
          element={
            <PageWrapper title={`Welcome to the new FreeSewing.org site, powered by v3`}>
              <BlogPost path="/blog/welcome-to-freesewining-3">
                <BlogPost1 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/v4-6-0-crux"
          element={
            <PageWrapper title={`FreeSewing 4.6 brings Crux, the climbing pants`}>
              <BlogPost path="/blog/v4-6-0-crux">
                <BlogPost2 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/v4-5-0-library"
          element={
            <PageWrapper title={`Announcing the FreeSewing Library`}>
              <BlogPost path="/blog/v4-5-0-library">
                <BlogPost3 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/v4-4-0-sophie"
          element={
            <PageWrapper title={`FreeSewing 4.4 brings Sophie, a slip dress design`}>
              <BlogPost path="/blog/v4-4-0-sophie">
                <BlogPost4 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/v4-3-0-percy"
          element={
            <PageWrapper title={`FreeSewing 4.3 adds our new Percy design`}>
              <BlogPost path="/blog/v4-3-0-percy">
                <BlogPost5 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/v3-umbrella-post"
          element={
            <PageWrapper title={`Everything about FreeSewing v3: Umbrella post`}>
              <BlogPost path="/blog/v3-umbrella-post">
                <BlogPost6 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/v3-2-0"
          element={
            <PageWrapper title={`FreeSewing v3.2.0 is out, brings 3 new designs`}>
              <BlogPost path="/blog/v3-2-0">
                <BlogPost7 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/v2-22-then-v3"
          element={
            <PageWrapper
              title={`FreeSewing v2.22 is out, and will be the final minor release before v3`}
            >
              <BlogPost path="/blog/v2-22-then-v3">
                <BlogPost8 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/us-and-eu"
          element={
            <PageWrapper
              title={`Putting some distance between our users and the new US administration`}
            >
              <BlogPost path="/blog/us-and-eu">
                <BlogPost9 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/the-refashioners-2017"
          element={
            <PageWrapper
              title={`The Refashioners 2017 - Now with a Blake Blazer preview and 100% more zebra`}
            >
              <BlogPost path="/blog/the-refashioners-2017">
                <BlogPost10 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2019-01"
          element={
            <PageWrapper title={`Monthly roundup - January 2019: The big beta update`}>
              <BlogPost path="/blog/roundup-2019-01">
                <BlogPost11 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-11"
          element={
            <PageWrapper
              title={`Monthly roundup - November 2018: New showcases and a (false) security alarm`}
            >
              <BlogPost path="/blog/roundup-2018-11">
                <BlogPost12 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-10"
          element={
            <PageWrapper title={`Monthly roundup - October 2018: Progress on beta.freesewing.org`}>
              <BlogPost path="/blog/roundup-2018-10">
                <BlogPost13 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-09"
          element={
            <PageWrapper
              title={`Monthly roundup - September 2018: Shin, loads of JavaScript, and a long TODO list`}
            >
              <BlogPost path="/blog/roundup-2018-09">
                <BlogPost14 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-07"
          element={
            <PageWrapper title={`Monthly roundup - July 2018: French and waiting for Sandy`}>
              <BlogPost path="/blog/roundup-2018-07">
                <BlogPost15 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-06"
          element={
            <PageWrapper
              title={`Monthly roundup - June 2018: German, Penelope, and more womenswear on the horizon`}
            >
              <BlogPost path="/blog/roundup-2018-06">
                <BlogPost16 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-05"
          element={
            <PageWrapper title={`Monthly roundup - May 2018: The post-GDPR era is upon us`}>
              <BlogPost path="/blog/roundup-2018-05">
                <BlogPost17 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-04"
          element={
            <PageWrapper title={`Monthly roundup - April 2018: Calm before the storm`}>
              <BlogPost path="/blog/roundup-2018-04">
                <BlogPost18 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-03"
          element={
            <PageWrapper
              title={`Monthly roundup - March 2018: Parlez-vous français? Sprechen Sie Deutsch? ¿Hablas español? 你會說中文嗎？`}
            >
              <BlogPost path="/blog/roundup-2018-03">
                <BlogPost19 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-02"
          element={
            <PageWrapper
              title={`Monthly roundup - February 2018: Core 1.7.0 with Sven, Carlton, and Carlita improvements. Plus GDRP, vim, and Jaeger`}
            >
              <BlogPost path="/blog/roundup-2018-02">
                <BlogPost20 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2018-01"
          element={
            <PageWrapper
              title={`Monthly roundup - January 2018: Inkscape DPI, version awareness, Bail, and Carlita`}
            >
              <BlogPost path="/blog/roundup-2018-01">
                <BlogPost21 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2017-12"
          element={
            <PageWrapper
              title={`Monthly roundup - December 2017: Patrons, Bent, Carlton, Florent, and the looming Inkscape issue`}
            >
              <BlogPost path="/blog/roundup-2017-12">
                <BlogPost22 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2017-11"
          element={
            <PageWrapper
              title={`Monthly roundup - November 2017: Benjamin, on-boarding, showcases, and our on-demand tiler`}
            >
              <BlogPost path="/blog/roundup-2017-11">
                <BlogPost23 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2017-10"
          element={
            <PageWrapper
              title={`Monthly roundup - October 2017: Huey, Roy, community building and pattern cover pages`}
            >
              <BlogPost path="/blog/roundup-2017-10">
                <BlogPost24 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/roundup-2017-09"
          element={
            <PageWrapper
              title={`Monthly roundup - September 2017: Simon complications, email issues, and donations are up this year.`}
            >
              <BlogPost path="/blog/roundup-2017-09">
                <BlogPost25 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/react-17"
          element={
            <PageWrapper title={`FreeSewing 2.16 comes with React 17 and Webpack 5`}>
              <BlogPost path="/blog/react-17">
                <BlogPost26 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/privacy-choices"
          element={
            <PageWrapper
              title={`The choices I've made to protect your privacy. Or why you won't be getting any cookies.`}
            >
              <BlogPost path="/blog/privacy-choices">
                <BlogPost27 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/our-newest-design-is-the-tristan-top"
          element={
            <PageWrapper title={`Our newest design is the Tristan top`}>
              <BlogPost path="/blog/our-newest-design-is-the-tristan-top">
                <BlogPost28 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/open-for-business"
          element={
            <PageWrapper
              title={`Freesewing.org is open for business. That is, the business of giving away free sewing patterns`}
            >
              <BlogPost path="/blog/open-for-business">
                <BlogPost29 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/open-backend-api"
          element={
            <PageWrapper title={`Opening up the FreeSewing backend API`}>
              <BlogPost path="/blog/open-backend-api">
                <BlogPost30 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/meet-paco"
          element={
            <PageWrapper title={`Meet Paco: Our new unisex pattern for stylish summer pants`}>
              <BlogPost path="/blog/meet-paco">
                <BlogPost31 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/lets-meet-up-in-2019"
          element={
            <PageWrapper title={`Let's meet up in 2019! And other end-of-year musings`}>
              <BlogPost path="/blog/lets-meet-up-in-2019">
                <BlogPost32 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/huey-hoodie-beta"
          element={
            <PageWrapper
              title={`The Huey Hoodie is now available in beta. Which begs the question, what does it mean for a pattern to be in Beta?`}
            >
              <BlogPost path="/blog/huey-hoodie-beta">
                <BlogPost33 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/holmes-deerstalker-hat"
          element={
            <PageWrapper title={`New pattern: The Holmes Deerstalker Hat`}>
              <BlogPost path="/blog/holmes-deerstalker-hat">
                <BlogPost34 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/halloween-ideas-2021"
          element={
            <PageWrapper title={`Get your Halloween going with these inspirational costume ideas`}>
              <BlogPost path="/blog/halloween-ideas-2021">
                <BlogPost35 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/halloween-cosplays-2021"
          element={
            <PageWrapper
              title={`10 cosplays you can make from FreeSewing patterns to get you in the Halloween mood`}
            >
              <BlogPost path="/blog/halloween-cosplays-2021">
                <BlogPost36 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/gdpr-ready"
          element={
            <PageWrapper
              title={`Welcome to our new website. It's GDPR compliant, speaks 3 languages, and smells of wet paint`}
            >
              <BlogPost path="/blog/gdpr-ready">
                <BlogPost37 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/gdpr-plan"
          element={
            <PageWrapper
              title={`The General Data Protection Regulation of the European Union: Our battle plan.`}
            >
              <BlogPost path="/blog/gdpr-plan">
                <BlogPost38 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/freesewing-v3-1"
          element={
            <PageWrapper
              title={`FreeSewing v3.1 is out with two new designs, and a reminder that we now stream updates`}
            >
              <BlogPost path="/blog/freesewing-v3-1">
                <BlogPost39 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/freesewing-v2-7"
          element={
            <PageWrapper
              title={`FreeSewing v2.7: Titan, changes to measurements, and a long list of improvements`}
            >
              <BlogPost path="/blog/freesewing-v2-7">
                <BlogPost40 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/freesewing-v2-1"
          element={
            <PageWrapper
              title={`FreeSewing v2.1: Three new patterns, expert mode, and help with measurements`}
            >
              <BlogPost path="/blog/freesewing-v2-1">
                <BlogPost41 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/freesewing-is-now-pay-what-you-want"
          element={
            <PageWrapper title={`FreeSewing is now pay-what-you-want`}>
              <BlogPost path="/blog/freesewing-is-now-pay-what-you-want">
                <BlogPost42 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/freesewing-goes-jamstack"
          element={
            <PageWrapper
              title={`We're JAMstack, we're JAMstack, we're JAMstack, we're JAMstack, we're JAMstack, we're JAMstack, we're JAMstack, and I hope you like JAMstack too`}
            >
              <BlogPost path="/blog/freesewing-goes-jamstack">
                <BlogPost43 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/freesewing-2-21"
          element={
            <PageWrapper title={`FreeSewing 2.21 adds Bob, Hi, Lucy, Noble and Unice designs`}>
              <BlogPost path="/blog/freesewing-2-21">
                <BlogPost44 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/freesewing-2-19"
          element={
            <PageWrapper
              title={`FreeSewing 2.19 brings Bee, Lunetius, Tiberius, Walburga, a new plugin, and a bunch of improvements and fixes`}
            >
              <BlogPost path="/blog/freesewing-2-19">
                <BlogPost45 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/florent-flat-cap-beta"
          element={
            <PageWrapper
              title={`The Florent Flat Cap pattern is now available in beta. That's another gift sorted.`}
            >
              <BlogPost path="/blog/florent-flat-cap-beta">
                <BlogPost46 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/florence-face-mask"
          element={
            <PageWrapper title={`We just published a face mask pattern, because coronavirus`}>
              <BlogPost path="/blog/florence-face-mask">
                <BlogPost47 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/facemask-frenzy"
          element={
            <PageWrapper
              title={`Calling all makers: Here's a 1-page PDF facemask pattern; Now go make some and help beat this thing`}
            >
              <BlogPost path="/blog/facemask-frenzy">
                <BlogPost48 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/email-spam-problems"
          element={
            <PageWrapper title={`Thanks for nothing Microsoft; Email shouldn't be this hard`}>
              <BlogPost path="/blog/email-spam-problems">
                <BlogPost49 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/email-breakdown-post-mortem"
          element={
            <PageWrapper title={`Email communication breakdown post-mortem`}>
              <BlogPost path="/blog/email-breakdown-post-mortem">
                <BlogPost50 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/cornelius-cycling-breeches"
          element={
            <PageWrapper
              title={`These Cornelius cycling breeches are Wouter's latest gift to us all`}
            >
              <BlogPost path="/blog/cornelius-cycling-breeches">
                <BlogPost51 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/core-v1-3-0-is-out"
          element={
            <PageWrapper
              title={`Freesewing core v1.3.0 is out; Comes with fixes so good that we back-ported them to all your drafts`}
            >
              <BlogPost path="/blog/core-v1-3-0-is-out">
                <BlogPost52 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/core-1-8-jaeger-across-back"
          element={
            <PageWrapper
              title={`Freesewing core 1.8: Jaeger Jacket is in, across back measurement is out`}
            >
              <BlogPost path="/blog/core-1-8-jaeger-across-back">
                <BlogPost53 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/claim-your-showcase-posts-for-eternal-glory"
          element={
            <PageWrapper title={`Claim your showcase posts for eternal glory`}>
              <BlogPost path="/blog/claim-your-showcase-posts-for-eternal-glory">
                <BlogPost54 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/calling-all-patrons"
          element={
            <PageWrapper title={`Calling all Patrons; Join our bedrock of loyal supporters.`}>
              <BlogPost path="/blog/calling-all-patrons">
                <BlogPost55 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/bye-2020"
          element={
            <PageWrapper title={`The year 2020 was something alright`}>
              <BlogPost path="/blog/bye-2020">
                <BlogPost56 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/breanna-measurements-sizes-in-2-2"
          element={
            <PageWrapper
              title={`A look at what's new in FreeSewing 2.2, including Breanna, our bodice block for womenswear`}
            >
              <BlogPost path="/blog/breanna-measurements-sizes-in-2-2">
                <BlogPost57 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/benjamin-bow-tie-beta"
          element={
            <PageWrapper
              title={`The Benjamin Bow Tie pattern is now available in beta. And I didn't even have to do anything.`}
            >
              <BlogPost path="/blog/benjamin-bow-tie-beta">
                <BlogPost58 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/bella-bodice-block"
          element={
            <PageWrapper title={`The Bella bodice block for womenswear`}>
              <BlogPost path="/blog/bella-bodice-block">
                <BlogPost59 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/backend-vuln-202603"
          element={
            <PageWrapper
              title={`Post-Disclosure Report: FreeSewing v4.7.0 fixes several security issues in FreeSewing backend code`}
            >
              <BlogPost path="/blog/backend-vuln-202603">
                <BlogPost60 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-v4"
          element={
            <PageWrapper title={`Announcing FreeSewing v4`}>
              <BlogPost path="/blog/announcing-v4">
                <BlogPost61 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-v2"
          element={
            <PageWrapper title={`Announcing FreeSewing v2.0`}>
              <BlogPost path="/blog/announcing-v2">
                <BlogPost62 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-ursula"
          element={
            <PageWrapper
              title={`Announcing Ursula, a basic, highly-customizable underwear pattern`}
            >
              <BlogPost path="/blog/announcing-ursula">
                <BlogPost63 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-teagan"
          element={
            <PageWrapper title={`FreeSewing 2.9 brings our Teagan T-shirt pattern`}>
              <BlogPost path="/blog/announcing-teagan">
                <BlogPost64 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-sven"
          element={
            <PageWrapper
              title={`Announcing the Sven Sweater; A basic sweater based on the Brian body block`}
            >
              <BlogPost path="/blog/announcing-sven">
                <BlogPost65 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-shin"
          element={
            <PageWrapper title={`Announcing Shin, a swim trunks pattern`}>
              <BlogPost path="/blog/announcing-shin">
                <BlogPost66 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-sandy"
          element={
            <PageWrapper title={`Announcing Sandy, a circle skirt designed by @AlfyLyr`}>
              <BlogPost path="/blog/announcing-sandy">
                <BlogPost67 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-sabrina"
          element={
            <PageWrapper title={`FreeSewing 4.1 brings the Sabrina Sports Bra`}>
              <BlogPost path="/blog/announcing-sabrina">
                <BlogPost68 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-penelope"
          element={
            <PageWrapper title={`Announcing the Penelope Pencil Skirt; And our womenswear roadmap`}>
              <BlogPost path="/blog/announcing-penelope">
                <BlogPost69 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-hortensia"
          element={
            <PageWrapper title={`Say hi to our latest pattern: The Hortensia handbag`}>
              <BlogPost path="/blog/announcing-hortensia">
                <BlogPost70 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-freesewing-v30"
          element={
            <PageWrapper title={`Announcing FreeSewing v3.0`}>
              <BlogPost path="/blog/announcing-freesewing-v30">
                <BlogPost71 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-freesewing-social"
          element={
            <PageWrapper title={`Announcing FreeSewing.social`}>
              <BlogPost path="/blog/announcing-freesewing-social">
                <BlogPost72 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-freesewing-library"
          element={
            <PageWrapper
              title={`Celebrating one year of freesewing.org: Announcing the freesewing library`}
            >
              <BlogPost path="/blog/announcing-freesewing-library">
                <BlogPost73 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-freesewing"
          element={
            <PageWrapper
              title={`Announcing freesewing, an open source platform for made-to-measure sewing patterns`}
            >
              <BlogPost path="/blog/announcing-freesewing">
                <BlogPost74 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-forum"
          element={
            <PageWrapper title={`Announcing the FreeSewing Forum`}>
              <BlogPost path="/blog/announcing-forum">
                <BlogPost75 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-devon-jett-sarah-sunny"
          element={
            <PageWrapper
              title={`FreeSewing 4.2 adds four new designs: the Devon and Jett jackets, and the Sarah and Sunny skirts`}
            >
              <BlogPost path="/blog/announcing-devon-jett-sarah-sunny">
                <BlogPost76 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-charlie"
          element={
            <PageWrapper title={`Charlie Chinos: who wants some new trousers?`}>
              <BlogPost path="/blog/announcing-charlie">
                <BlogPost77 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-carlton-and-bent"
          element={
            <PageWrapper
              title={`Announcing Carlton, aka the Sherlock Holmes coat, and the Bent Body Block`}
            >
              <BlogPost path="/blog/announcing-carlton-and-bent">
                <BlogPost78 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/announcing-carlita"
          element={
            <PageWrapper title={`Announcing Carlita, the womenswear version of our Carlton coat.`}>
              <BlogPost path="/blog/announcing-carlita">
                <BlogPost79 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/annnouncing-yuri"
          element={
            <PageWrapper title={`Announcing FreeSewing v2.18: Congratulations, it's a Yuri`}>
              <BlogPost path="/blog/annnouncing-yuri">
                <BlogPost80 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/all-contributors"
          element={
            <PageWrapper title={`Calling all contributors`}>
              <BlogPost path="/blog/all-contributors">
                <BlogPost81 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/albert-apron"
          element={
            <PageWrapper
              title={`We haz apron now: FreeSewing 2.10 brings you Albert, a humble apron pattern`}
            >
              <BlogPost path="/blog/albert-apron">
                <BlogPost82 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/a-call-for-help"
          element={
            <PageWrapper title={`Please help grow FreeSewing beyond what I can do on my own`}>
              <BlogPost path="/blog/a-call-for-help">
                <BlogPost83 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/2021-wrapup"
          element={
            <PageWrapper
              title={`2021 wrap-up: A new FreeSewing.dev and announcing our bug bounty program`}
            >
              <BlogPost path="/blog/2021-wrapup">
                <BlogPost84 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/2019-yearly-report"
          element={
            <PageWrapper title={`4109 reasons to be happy about 2019`}>
              <BlogPost path="/blog/2019-yearly-report">
                <BlogPost85 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/blog/2-20-for-dolls"
          element={
            <PageWrapper title={`FreeSewing 2.20: Would you like it smaller?`}>
              <BlogPost path="/blog/2-20-for-dolls">
                <BlogPost86 />
              </BlogPost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/zees-lunetius-lacerna"
          element={
            <PageWrapper title={`Zee's handsewn Lunetius lacerna`}>
              <ShowcasePost path="/showcase/zees-lunetius-lacerna">
                <ShowcasePost1 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/yuri-by-its-designer"
          element={
            <PageWrapper title={`The original Yuri by its designer`}>
              <ShowcasePost path="/showcase/yuri-by-its-designer">
                <ShowcasePost2 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/yoga-set-by-paul"
          element={
            <PageWrapper title={`Yoga Outfit by Paul`}>
              <ShowcasePost path="/showcase/yoga-set-by-paul">
                <ShowcasePost3 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/yellow-button-simon"
          element={
            <PageWrapper title={`Just look how happy JV is with his Simon shirt`}>
              <ShowcasePost path="/showcase/yellow-button-simon">
                <ShowcasePost4 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/xl-octoplushy-by-lasermonkey12"
          element={
            <PageWrapper title={`XL Octoplushy by lasermonkey12`}>
              <ShowcasePost path="/showcase/xl-octoplushy-by-lasermonkey12">
                <ShowcasePost5 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/woolen-wahid"
          element={
            <PageWrapper title={`Woolen Wahid`}>
              <ShowcasePost path="/showcase/woolen-wahid">
                <ShowcasePost6 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wonderful-waralees-by-tuesday"
          element={
            <PageWrapper title={`Wonderful Waralees by Tuesday`}>
              <ShowcasePost path="/showcase/wonderful-waralees-by-tuesday">
                <ShowcasePost7 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wonder-woman-simon"
          element={
            <PageWrapper title={`A Wonder Women simon by JV`}>
              <ShowcasePost path="/showcase/wonder-woman-simon">
                <ShowcasePost8 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wonder-warrior-jacket"
          element={
            <PageWrapper
              title={`A wonder woman themed jacket based on the Brian Body Block by Myxter Hyde`}
            >
              <ShowcasePost path="/showcase/wonder-warrior-jacket">
                <ShowcasePost9 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/who-can-resist-a-cuddly-shark-named-hi"
          element={
            <PageWrapper title={`Who can resist a cuddly shark named Hi`}>
              <ShowcasePost path="/showcase/who-can-resist-a-cuddly-shark-named-hi">
                <ShowcasePost10 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/white-satin-sophie"
          element={
            <PageWrapper title={`Sophie in white Satin`}>
              <ShowcasePost path="/showcase/white-satin-sophie">
                <ShowcasePost11 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/watermelon-charlie-chinos"
          element={
            <PageWrapper title={`Watermelon Charlie Chinos`}>
              <ShowcasePost path="/showcase/watermelon-charlie-chinos">
                <ShowcasePost12 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/waralees-by-moderndragon-featuring-a-fancy-seam-finish"
          element={
            <PageWrapper title={`Waralees by moderndragon, featuring a fancy seam finish`}>
              <ShowcasePost path="/showcase/waralees-by-moderndragon-featuring-a-fancy-seam-finish">
                <ShowcasePost13 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/waralees-by-gaelle"
          element={
            <PageWrapper title={`Waralees by Gaëlle`}>
              <ShowcasePost path="/showcase/waralees-by-gaelle">
                <ShowcasePost14 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/waralee-wrap-pants-by-wouter"
          element={
            <PageWrapper title={`Waralee wrap pants by Wouter`}>
              <ShowcasePost path="/showcase/waralee-wrap-pants-by-wouter">
                <ShowcasePost15 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/waralee-with-pocket-by-nael"
          element={
            <PageWrapper title={`Waralee with pocket, by Naël`}>
              <ShowcasePost path="/showcase/waralee-with-pocket-by-nael">
                <ShowcasePost16 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/waralee-shorts-by-space"
          element={
            <PageWrapper title={`Waralee shorts by Space`}>
              <ShowcasePost path="/showcase/waralee-shorts-by-space">
                <ShowcasePost17 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/waralee-by-wouter"
          element={
            <PageWrapper title={`Waralee by Wouter`}>
              <ShowcasePost path="/showcase/waralee-by-wouter">
                <ShowcasePost18 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/walburga-the-wappenrock"
          element={
            <PageWrapper title={`Walburga the Wappenrock`}>
              <ShowcasePost path="/showcase/walburga-the-wappenrock">
                <ShowcasePost19 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-waistcoat-by-womp"
          element={
            <PageWrapper title={`Wahid waistcoat by womp`}>
              <ShowcasePost path="/showcase/wahid-waistcoat-by-womp">
                <ShowcasePost20 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-kaena"
          element={
            <PageWrapper title={`Purple Wahid by Kaena`}>
              <ShowcasePost path="/showcase/wahid-kaena">
                <ShowcasePost21 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-jeroen"
          element={
            <PageWrapper title={`Red Plaid Wahid Waistcoat by Jeroen`}>
              <ShowcasePost path="/showcase/wahid-jeroen">
                <ShowcasePost22 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-in-dark-green"
          element={
            <PageWrapper title={`Wahid in dark green`}>
              <ShowcasePost path="/showcase/wahid-in-dark-green">
                <ShowcasePost23 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-grey-windowpane"
          element={
            <PageWrapper title={`A grey windowpane Wahid`}>
              <ShowcasePost path="/showcase/wahid-grey-windowpane">
                <ShowcasePost24 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-by-pho"
          element={
            <PageWrapper title={`Wahid by Pho`}>
              <ShowcasePost path="/showcase/wahid-by-pho">
                <ShowcasePost25 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-by-ogredandy"
          element={
            <PageWrapper title={`Wahid by ogredandy`}>
              <ShowcasePost path="/showcase/wahid-by-ogredandy">
                <ShowcasePost26 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-by-minty"
          element={
            <PageWrapper title={`Wahid by Minty`}>
              <ShowcasePost path="/showcase/wahid-by-minty">
                <ShowcasePost27 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/wahid-by-adam"
          element={
            <PageWrapper title={`Wahid by Adam`}>
              <ShowcasePost path="/showcase/wahid-by-adam">
                <ShowcasePost28 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ursulas-with-lace"
          element={
            <PageWrapper title={`Ursulas with lace`}>
              <ShowcasePost path="/showcase/ursulas-with-lace">
                <ShowcasePost29 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ursula-undies-by-cakeymcdoodle"
          element={
            <PageWrapper title={`Ursula undies by cakeymcdoodle`}>
              <ShowcasePost path="/showcase/ursula-undies-by-cakeymcdoodle">
                <ShowcasePost30 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ursula-test-pairs"
          element={
            <PageWrapper title={`Early tests of Ursula`}>
              <ShowcasePost path="/showcase/ursula-test-pairs">
                <ShowcasePost31 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ursula-by-starf"
          element={
            <PageWrapper title={`Ursula by Starf`}>
              <ShowcasePost path="/showcase/ursula-by-starf">
                <ShowcasePost32 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ursula-by-karen"
          element={
            <PageWrapper title={`A jazzy pair of Ursula undies`}>
              <ShowcasePost path="/showcase/ursula-by-karen">
                <ShowcasePost33 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ursula-and-bee"
          element={
            <PageWrapper title={`A reversible Ursula and Bee swimsuit`}>
              <ShowcasePost path="/showcase/ursula-and-bee">
                <ShowcasePost34 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/two-tone-teagan"
          element={
            <PageWrapper title={`Two-Tone Teagan`}>
              <ShowcasePost path="/showcase/two-tone-teagan">
                <ShowcasePost35 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/two-short-sleeved-simons-by-lasermonkey12"
          element={
            <PageWrapper title={`Two short-sleeved Simons by lasermonkey12`}>
              <ShowcasePost path="/showcase/two-short-sleeved-simons-by-lasermonkey12">
                <ShowcasePost36 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/two-non-binary-hi"
          element={
            <PageWrapper title={`Two Non-binary Hi`}>
              <ShowcasePost path="/showcase/two-non-binary-hi">
                <ShowcasePost37 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/two-bruce-boxer-briefs"
          element={
            <PageWrapper title={`Two Bruce boxer briefs`}>
              <ShowcasePost path="/showcase/two-bruce-boxer-briefs">
                <ShowcasePost38 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/tristan-tap-pants"
          element={
            <PageWrapper title={`Tristan tap pants`}>
              <ShowcasePost path="/showcase/tristan-tap-pants">
                <ShowcasePost39 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/trayvon-tie-square"
          element={
            <PageWrapper title={`Trayvon Tie + Square`}>
              <ShowcasePost path="/showcase/trayvon-tie-square">
                <ShowcasePost40 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/trayvon-tie-by-aneconradie"
          element={
            <PageWrapper title={`Trayvon tie by Aneconradie`}>
              <ShowcasePost path="/showcase/trayvon-tie-by-aneconradie">
                <ShowcasePost41 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/trans-octopus"
          element={
            <PageWrapper title={`A small Octoplushy in the colors of the trans flag by halbmoki`}>
              <ShowcasePost path="/showcase/trans-octopus">
                <ShowcasePost42 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/trans-hi-by-halbmoki"
          element={
            <PageWrapper title={`Trans Hi by Halbmoki`}>
              <ShowcasePost path="/showcase/trans-hi-by-halbmoki">
                <ShowcasePost43 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/trampoline-punk-a-punk-suit-made-from-a-trampoline-using-the-jaeger-jacket-and-charlie-chinos-patterns"
          element={
            <PageWrapper
              title={`Trampoline Punk: A Punk Suit Made from a Trampoline Using the Jaeger Jacket and Charlie Chinos Patterns`}
            >
              <ShowcasePost path="/showcase/trampoline-punk-a-punk-suit-made-from-a-trampoline-using-the-jaeger-jacket-and-charlie-chinos-patterns">
                <ShowcasePost44 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/titan-by-deby"
          element={
            <PageWrapper title={`Titan by Deby`}>
              <ShowcasePost path="/showcase/titan-by-deby">
                <ShowcasePost45 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/tinysharks"
          element={
            <PageWrapper title={`A shiver of tiny sharks by halbmoki`}>
              <ShowcasePost path="/showcase/tinysharks">
                <ShowcasePost46 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/tight-aaron"
          element={
            <PageWrapper title={`Aaron in signature purple, but arguably too tight`}>
              <ShowcasePost path="/showcase/tight-aaron">
                <ShowcasePost47 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/tiberius-the-tunica"
          element={
            <PageWrapper title={`Tiberius the Tunica`}>
              <ShowcasePost path="/showcase/tiberius-the-tunica">
                <ShowcasePost48 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/theo-jeroen"
          element={
            <PageWrapper title={`Red Plaid Theo Shorts by Jeroen`}>
              <ShowcasePost path="/showcase/theo-jeroen">
                <ShowcasePost49 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/theo-by-theodore"
          element={
            <PageWrapper title={`Theodore makes cropped Theo trousers`}>
              <ShowcasePost path="/showcase/theo-by-theodore">
                <ShowcasePost50 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/the-first-devon"
          element={
            <PageWrapper title={`The first devon`}>
              <ShowcasePost path="/showcase/the-first-devon">
                <ShowcasePost51 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/the-bella-block-by-rockerkitten"
          element={
            <PageWrapper title={`The Bella block by RockerKitten`}>
              <ShowcasePost path="/showcase/the-bella-block-by-rockerkitten">
                <ShowcasePost52 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/teagans-for-swimming"
          element={
            <PageWrapper title={`Two Teagans for Swimming`}>
              <ShowcasePost path="/showcase/teagans-for-swimming">
                <ShowcasePost53 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/teagan-karen"
          element={
            <PageWrapper title={`Teagan T-Shirt by Karen`}>
              <ShowcasePost path="/showcase/teagan-karen">
                <ShowcasePost54 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/teagan-by-karen"
          element={
            <PageWrapper title={`Scalloped Hem Teagan T-Shirt by Karen`}>
              <ShowcasePost path="/showcase/teagan-by-karen">
                <ShowcasePost55 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/teagan-by-daryl"
          element={
            <PageWrapper title={`Daryl's cropped Teagan t-shirt`}>
              <ShowcasePost path="/showcase/teagan-by-daryl">
                <ShowcasePost56 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/tartan-fu-mask"
          element={
            <PageWrapper title={`A Florence face mask in red and blue`}>
              <ShowcasePost path="/showcase/tartan-fu-mask">
                <ShowcasePost57 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/tamiko-by-gaelle"
          element={
            <PageWrapper title={`Tamiko by Gaëlle`}>
              <ShowcasePost path="/showcase/tamiko-by-gaelle">
                <ShowcasePost58 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sven-nr3"
          element={
            <PageWrapper title={`A green Sven with a black shoulder detail and ribbing`}>
              <ShowcasePost path="/showcase/sven-nr3">
                <ShowcasePost59 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sven-nr2"
          element={
            <PageWrapper title={`The world's most boring sweater, perfect for the office`}>
              <ShowcasePost path="/showcase/sven-nr2">
                <ShowcasePost60 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sven-nr1"
          element={
            <PageWrapper title={`An era-appropriate Sven`}>
              <ShowcasePost path="/showcase/sven-nr1">
                <ShowcasePost61 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/surprise-giant-hi-by-lasermonkey12"
          element={
            <PageWrapper title={`Surprise-giant Hi by lasermonkey12`}>
              <ShowcasePost path="/showcase/surprise-giant-hi-by-lasermonkey12">
                <ShowcasePost62 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/suit"
          element={
            <PageWrapper title={`I made a Suit!`}>
              <ShowcasePost path="/showcase/suit">
                <ShowcasePost63 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/stripey-teagan"
          element={
            <PageWrapper title={`A Spectacular Stripey Teagan`}>
              <ShowcasePost path="/showcase/stripey-teagan">
                <ShowcasePost64 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sterling42-wahid"
          element={
            <PageWrapper title={`Sterling42's Wahid`}>
              <ShowcasePost path="/showcase/sterling42-wahid">
                <ShowcasePost65 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/speckles-simon"
          element={
            <PageWrapper title={`A speckled simon by Allie for her husband`}>
              <ShowcasePost path="/showcase/speckles-simon">
                <ShowcasePost66 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sophie-mockup-1"
          element={
            <PageWrapper title={`A Sophie Mockup`}>
              <ShowcasePost path="/showcase/sophie-mockup-1">
                <ShowcasePost67 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sophie-dress-added-lace-details"
          element={
            <PageWrapper title={`Sophie Dress with added lace details`}>
              <ShowcasePost path="/showcase/sophie-dress-added-lace-details">
                <ShowcasePost68 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/small-calico-skully-and-a-bit-of-a-pattern-test-too"
          element={
            <PageWrapper title={`Small calico Skully (and a bit of a pattern test too)`}>
              <ShowcasePost path="/showcase/small-calico-skully-and-a-bit-of-a-pattern-test-too">
                <ShowcasePost69 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sleeveless-simon-by-lasermonkey12"
          element={
            <PageWrapper title={`Sleeveless Simone by lasermonkey12`}>
              <ShowcasePost path="/showcase/sleeveless-simon-by-lasermonkey12">
                <ShowcasePost70 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simone-by-jackseye"
          element={
            <PageWrapper title={`Simone by Jackseye`}>
              <ShowcasePost path="/showcase/simone-by-jackseye">
                <ShowcasePost71 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simone-by-gaelle"
          element={
            <PageWrapper title={`Simone by Gaëlle`}>
              <ShowcasePost path="/showcase/simone-by-gaelle">
                <ShowcasePost72 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-white-stripe"
          element={
            <PageWrapper title={`White Striped Simon Shirt by Michele`}>
              <ShowcasePost path="/showcase/simon-white-stripe">
                <ShowcasePost73 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-shirt-by-solstice"
          element={
            <PageWrapper title={`Simon shirt by Solstice`}>
              <ShowcasePost path="/showcase/simon-shirt-by-solstice">
                <ShowcasePost74 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-shirt-by-sewingdentist"
          element={
            <PageWrapper title={`Simon shirt by sewingdentist`}>
              <ShowcasePost path="/showcase/simon-shirt-by-sewingdentist">
                <ShowcasePost75 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-on-snook"
          element={
            <PageWrapper title={`A Simon shirt by Kris for her Snook`}>
              <ShowcasePost path="/showcase/simon-on-snook">
                <ShowcasePost76 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-for-schorsch"
          element={
            <PageWrapper title={`A Simon for Schorsch`}>
              <ShowcasePost path="/showcase/simon-for-schorsch">
                <ShowcasePost77 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-stefan"
          element={
            <PageWrapper title={`Simon shirt by Stefan`}>
              <ShowcasePost path="/showcase/simon-by-stefan">
                <ShowcasePost78 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-sewandrew"
          element={
            <PageWrapper title={`Simon by Andrew`}>
              <ShowcasePost path="/showcase/simon-by-sewandrew">
                <ShowcasePost79 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-ramoth"
          element={
            <PageWrapper title={`Ramoth's first draft of the Simon with fit notes`}>
              <ShowcasePost path="/showcase/simon-by-ramoth">
                <ShowcasePost80 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-mick"
          element={
            <PageWrapper title={`Speckled Simon Shirt by Mick`}>
              <ShowcasePost path="/showcase/simon-by-mick">
                <ShowcasePost81 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-lasermonkey12-feat-hand-sewn-buttonholes"
          element={
            <PageWrapper title={`Simon by lasermonkey12, feat. hand-sewn buttonholes`}>
              <ShowcasePost path="/showcase/simon-by-lasermonkey12-feat-hand-sewn-buttonholes">
                <ShowcasePost82 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-julian"
          element={
            <PageWrapper title={`Simon by Julian`}>
              <ShowcasePost path="/showcase/simon-by-julian">
                <ShowcasePost83 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-deby"
          element={
            <PageWrapper title={`Simon by Deby`}>
              <ShowcasePost path="/showcase/simon-by-deby">
                <ShowcasePost84 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-anna"
          element={
            <PageWrapper title={`Simon shirt by Anna`}>
              <ShowcasePost path="/showcase/simon-by-anna">
                <ShowcasePost85 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-by-alan"
          element={
            <PageWrapper title={`Alan's short-sleeved Simon shirt`}>
              <ShowcasePost path="/showcase/simon-by-alan">
                <ShowcasePost86 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/simon-as-overshirt"
          element={
            <PageWrapper title={`Simon as overshirt by Ferdi`}>
              <ShowcasePost path="/showcase/simon-as-overshirt">
                <ShowcasePost87 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/side-seams-overlocked"
          element={
            <PageWrapper title={`Simon blue and white dots`}>
              <ShowcasePost path="/showcase/side-seams-overlocked">
                <ShowcasePost88 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/shorts"
          element={
            <PageWrapper title={`Shorts`}>
              <ShowcasePost path="/showcase/shorts">
                <ShowcasePost89 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/short-sleeve-short-leg-onyx-swimsuit"
          element={
            <PageWrapper title={`Short-sleeve, short-leg Onyx swimsuit`}>
              <ShowcasePost path="/showcase/short-sleeve-short-leg-onyx-swimsuit">
                <ShowcasePost90 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/short-sleeve-shelly-rash-guard"
          element={
            <PageWrapper title={`Short-sleeve Shelly rash guard`}>
              <ShowcasePost path="/showcase/short-sleeve-shelly-rash-guard">
                <ShowcasePost91 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/second-newborn-octoplushie"
          element={
            <PageWrapper title={`Another Octoplushie for another newborn!`}>
              <ShowcasePost path="/showcase/second-newborn-octoplushie">
                <ShowcasePost92 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sebastiansew-paco-2"
          element={
            <PageWrapper title={`Another outstanding ourdoorsy pair of Pacos by SebastianSew`}>
              <ShowcasePost path="/showcase/sebastiansew-paco-2">
                <ShowcasePost93 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sebastiansew-paco"
          element={
            <PageWrapper title={`SebastianSew's first-rate Paco pants, with elastic`}>
              <ShowcasePost path="/showcase/sebastiansew-paco">
                <ShowcasePost94 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/scifaeries-simon-shirt"
          element={
            <PageWrapper title={`SciFaerie's Simon shirt`}>
              <ShowcasePost path="/showcase/scifaeries-simon-shirt">
                <ShowcasePost95 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sandy-by-sunshine"
          element={
            <PageWrapper title={`Sandy skirt by Sunshine`}>
              <ShowcasePost path="/showcase/sandy-by-sunshine">
                <ShowcasePost96 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sandy-by-karin"
          element={
            <PageWrapper title={`Sandy by Karin`}>
              <ShowcasePost path="/showcase/sandy-by-karin">
                <ShowcasePost97 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sandy-by-jv"
          element={
            <PageWrapper title={`JV's dress made using a Sandy circle skirt`}>
              <ShowcasePost path="/showcase/sandy-by-jv">
                <ShowcasePost98 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sandy-by-anneke"
          element={
            <PageWrapper title={`Anneke's shiny black Sandy circle skirt`}>
              <ShowcasePost path="/showcase/sandy-by-anneke">
                <ShowcasePost99 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sandy-by-adam"
          element={
            <PageWrapper title={`Sandy Skirt by Adam`}>
              <ShowcasePost path="/showcase/sandy-by-adam">
                <ShowcasePost100 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sample-wahid"
          element={
            <PageWrapper title={`A blue/greenish Wahid waistcoat by joostdecock`}>
              <ShowcasePost path="/showcase/sample-wahid">
                <ShowcasePost101 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/sabrina-sports-bra-default-settings-viscoes-spandex-fabric-sewn-overlocker-burrito-method"
          element={
            <PageWrapper
              title={`Sabrina Sports Bra. Default settings in Viscoes Spandex fabric sewn on overlocker, burrito method`}
            >
              <ShowcasePost path="/showcase/sabrina-sports-bra-default-settings-viscoes-spandex-fabric-sewn-overlocker-burrito-method">
                <ShowcasePost102 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/rowans-leaf-print-florence"
          element={
            <PageWrapper title={`Rowan's leaf-print Florence`}>
              <ShowcasePost path="/showcase/rowans-leaf-print-florence">
                <ShowcasePost103 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/rowan-reversible-florence"
          element={
            <PageWrapper title={`Rowan's Reversible Florence`}>
              <ShowcasePost path="/showcase/rowan-reversible-florence">
                <ShowcasePost104 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/rostic-wahid"
          element={
            <PageWrapper title={`Rostic's excellent Wahid waistcoat`}>
              <ShowcasePost path="/showcase/rostic-wahid">
                <ShowcasePost105 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/rose-jaeger"
          element={
            <PageWrapper title={`Jaeger jacket in an English Garden print`}>
              <ShowcasePost path="/showcase/rose-jaeger">
                <ShowcasePost106 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/rockerkittens-simone-muslin-with-a-few-modifications"
          element={
            <PageWrapper title={`RockerKitten's Simone muslin with a few modifications`}>
              <ShowcasePost path="/showcase/rockerkittens-simone-muslin-with-a-few-modifications">
                <ShowcasePost107 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ricos-sven"
          element={
            <PageWrapper title={`Sven by Ricos`}>
              <ShowcasePost path="/showcase/ricos-sven">
                <ShowcasePost108 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ricos-huey"
          element={
            <PageWrapper title={`Huey by Ricos`}>
              <ShowcasePost path="/showcase/ricos-huey">
                <ShowcasePost109 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/reversible-wahid-waistcoat-for-toddler"
          element={
            <PageWrapper title={`A reversible Wahid waistcoat for a toddler`}>
              <ShowcasePost path="/showcase/reversible-wahid-waistcoat-for-toddler">
                <ShowcasePost110 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/redblaquegolden-simon-sandy"
          element={
            <PageWrapper
              title={`RedBlaqueGolden's vintage high fashion outfit featuring Simon and Sandy`}
            >
              <ShowcasePost path="/showcase/redblaquegolden-simon-sandy">
                <ShowcasePost111 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/red-theo"
          element={
            <PageWrapper title={`Red bermuda shorts by Petros`}>
              <ShowcasePost path="/showcase/red-theo">
                <ShowcasePost112 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/red-button-simon"
          element={
            <PageWrapper title={`Joost does Simon again`}>
              <ShowcasePost path="/showcase/red-button-simon">
                <ShowcasePost113 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ramoth-simon-flannel"
          element={
            <PageWrapper title={`Ramoth's Simon Flannel`}>
              <ShowcasePost path="/showcase/ramoth-simon-flannel">
                <ShowcasePost114 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ramoth-short-sleeve-simon"
          element={
            <PageWrapper title={`Ramoth's short-sleeve Simon shirt`}>
              <ShowcasePost path="/showcase/ramoth-short-sleeve-simon">
                <ShowcasePost115 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ramoth-cathrin-corset"
          element={
            <PageWrapper title={`Cathrin Corset by Ramoth`}>
              <ShowcasePost path="/showcase/ramoth-cathrin-corset">
                <ShowcasePost116 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/quilted-jersey-huey"
          element={
            <PageWrapper title={`A Huey in quilted jersey by Andrew Myles, aka Buster`}>
              <ShowcasePost path="/showcase/quilted-jersey-huey">
                <ShowcasePost117 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/quentin-carlita"
          element={
            <PageWrapper title={`Quentin's Carlita coat`}>
              <ShowcasePost path="/showcase/quentin-carlita">
                <ShowcasePost118 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/pyjama-paco-by-gaelle"
          element={
            <PageWrapper title={`Pyjama Paco by Gaëlle`}>
              <ShowcasePost path="/showcase/pyjama-paco-by-gaelle">
                <ShowcasePost119 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/purple-huey"
          element={
            <PageWrapper
              title={`This was the first ever Huey that's been made and of course it's purple`}
            >
              <ShowcasePost path="/showcase/purple-huey">
                <ShowcasePost120 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/purple-bruce"
          element={
            <PageWrapper title={`Purple boxers by zephine_malvimavie`}>
              <ShowcasePost path="/showcase/purple-bruce">
                <ShowcasePost121 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/printed-charlies-by-william"
          element={
            <PageWrapper title={`Printed Charlies by William`}>
              <ShowcasePost path="/showcase/printed-charlies-by-william">
                <ShowcasePost122 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/pregnant-lady-penelope"
          element={
            <PageWrapper title={`Pregnant-lady Penelope`}>
              <ShowcasePost path="/showcase/pregnant-lady-penelope">
                <ShowcasePost123 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/pirate-bruce"
          element={
            <PageWrapper title={`Boxers for Sjoerd, by Irene`}>
              <ShowcasePost path="/showcase/pirate-bruce">
                <ShowcasePost124 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/patterned-silk-sophie"
          element={
            <PageWrapper title={`Patterned Silk Sophie`}>
              <ShowcasePost path="/showcase/patterned-silk-sophie">
                <ShowcasePost125 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/patchwork-leather-wahid"
          element={
            <PageWrapper title={`Patchwork leather wahid!`}>
              <ShowcasePost path="/showcase/patchwork-leather-wahid">
                <ShowcasePost126 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/paco-pj-shorts"
          element={
            <PageWrapper title={`Paco PJ shorts, now with added yoke`}>
              <ShowcasePost path="/showcase/paco-pj-shorts">
                <ShowcasePost127 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/paco-by-stefan"
          element={
            <PageWrapper title={`Stefan's stripey Pacos`}>
              <ShowcasePost path="/showcase/paco-by-stefan">
                <ShowcasePost128 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/paco-by-karen"
          element={
            <PageWrapper title={`Tropical Pacos`}>
              <ShowcasePost path="/showcase/paco-by-karen">
                <ShowcasePost129 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/paco-by-joost"
          element={
            <PageWrapper title={`Joost does Paco`}>
              <ShowcasePost path="/showcase/paco-by-joost">
                <ShowcasePost130 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/packer-pocket-bruce-by-nael-with-mini-tutorial"
          element={
            <PageWrapper title={`Packer pocket Bruce by Naël with mini-tutorial`}>
              <ShowcasePost path="/showcase/packer-pocket-bruce-by-nael-with-mini-tutorial">
                <ShowcasePost131 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/outfit-wahid-theo-simon-by-paul"
          element={
            <PageWrapper title={`Outfit - Simon, Theo & Wahid by Paul`}>
              <ShowcasePost path="/showcase/outfit-wahid-theo-simon-by-paul">
                <ShowcasePost132 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/outfit-wahid-theo-florent-by-paul"
          element={
            <PageWrapper title={`Outfit - Florent, Theodore & Wahid by Paul`}>
              <ShowcasePost path="/showcase/outfit-wahid-theo-florent-by-paul">
                <ShowcasePost133 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/onyx-full-body-unisuit"
          element={
            <PageWrapper title={`A Onyx full-body unisuit`}>
              <ShowcasePost path="/showcase/onyx-full-body-unisuit">
                <ShowcasePost134 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/onyx-by-thrunic"
          element={
            <PageWrapper title={`Onyx by Thrunic`}>
              <ShowcasePost path="/showcase/onyx-by-thrunic">
                <ShowcasePost135 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/onyx-arica"
          element={
            <PageWrapper title={`Modified Onyx - Arica for Legacy Expo`}>
              <ShowcasePost path="/showcase/onyx-arica">
                <ShowcasePost136 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/octopus-variant-octoplushy"
          element={
            <PageWrapper title={`The “octopus” variant of Octoplushy`}>
              <ShowcasePost path="/showcase/octopus-variant-octoplushy">
                <ShowcasePost137 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/octoplushie-newborn"
          element={
            <PageWrapper title={`Octoplushie for a newborn`}>
              <ShowcasePost path="/showcase/octoplushie-newborn">
                <ShowcasePost138 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/nsfw-bruce"
          element={
            <PageWrapper title={`The lesser-spotted shot of Bruce on an actual human being`}>
              <ShowcasePost path="/showcase/nsfw-bruce">
                <ShowcasePost139 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/noble-based-evening-gown-with-sweetheart-neckline"
          element={
            <PageWrapper title={`Noble-based evening gown with sweetheart neckline`}>
              <ShowcasePost path="/showcase/noble-based-evening-gown-with-sweetheart-neckline">
                <ShowcasePost140 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/no-waistband-cornelius-cycling-breeches"
          element={
            <PageWrapper title={`No-waistband Cornelius cycling breeches`}>
              <ShowcasePost path="/showcase/no-waistband-cornelius-cycling-breeches">
                <ShowcasePost141 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/nani-hugo"
          element={
            <PageWrapper title={`Hugo hacked into a zip-up hoodie by Nani Roma`}>
              <ShowcasePost path="/showcase/nani-hugo">
                <ShowcasePost142 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/my-try-hi-shark-pattern"
          element={
            <PageWrapper title={`My try for the Hi the shark pattern`}>
              <ShowcasePost path="/showcase/my-try-hi-shark-pattern">
                <ShowcasePost143 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/my-fisrt-sewing-project"
          element={
            <PageWrapper title={`My fisrt sewing project!`}>
              <ShowcasePost path="/showcase/my-fisrt-sewing-project">
                <ShowcasePost144 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/more-wahid-by-adam"
          element={
            <PageWrapper title={`Another Wahid waistcoat by Adam`}>
              <ShowcasePost path="/showcase/more-wahid-by-adam">
                <ShowcasePost145 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/more-shin-swim-shorts"
          element={
            <PageWrapper title={`More Shin swim shorts`}>
              <ShowcasePost path="/showcase/more-shin-swim-shorts">
                <ShowcasePost146 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/modified-tamiko-nursing-cover"
          element={
            <PageWrapper title={`Modified Tamiko as a nursing cover`}>
              <ShowcasePost path="/showcase/modified-tamiko-nursing-cover">
                <ShowcasePost147 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/minthaj-next-his-brother"
          element={
            <PageWrapper title={`Minthaj next to his brother`}>
              <ShowcasePost path="/showcase/minthaj-next-his-brother">
                <ShowcasePost148 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/minoan-jett"
          element={
            <PageWrapper title={`Jett with Minoan fresco appliques`}>
              <ShowcasePost path="/showcase/minoan-jett">
                <ShowcasePost149 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/mini-shin-swim-trunks"
          element={
            <PageWrapper title={`Mini Shin swim trunks`}>
              <ShowcasePost path="/showcase/mini-shin-swim-trunks">
                <ShowcasePost150 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/mid-weight-devon"
          element={
            <PageWrapper title={`This is what I made the design for`}>
              <ShowcasePost path="/showcase/mid-weight-devon">
                <ShowcasePost151 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/microhi"
          element={
            <PageWrapper title={`microHi`}>
              <ShowcasePost path="/showcase/microhi">
                <ShowcasePost152 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/mermaid-scale-print-waralees-by-magicantace"
          element={
            <PageWrapper title={`Mermaid scale print Waralees by MagicantAce`}>
              <ShowcasePost path="/showcase/mermaid-scale-print-waralees-by-magicantace">
                <ShowcasePost153 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/meine-erste-badehose"
          element={
            <PageWrapper title={`My first swim trunks`}>
              <ShowcasePost path="/showcase/meine-erste-badehose">
                <ShowcasePost154 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/meet-octoplushy"
          element={
            <PageWrapper title={`Meet Octoplushy`}>
              <ShowcasePost path="/showcase/meet-octoplushy">
                <ShowcasePost155 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/matching-simon"
          element={
            <PageWrapper title={`Matching simon shirts for these two cuties`}>
              <ShowcasePost path="/showcase/matching-simon">
                <ShowcasePost156 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/matching-florents"
          element={
            <PageWrapper title={`A matching set of Florents`}>
              <ShowcasePost path="/showcase/matching-florents">
                <ShowcasePost157 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/mark-wears-simon"
          element={
            <PageWrapper title={`Mark wears a simon shirt made by his wife`}>
              <ShowcasePost path="/showcase/mark-wears-simon">
                <ShowcasePost158 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/magicantace-breanna-sandy"
          element={
            <PageWrapper title={`MagicantAce's doll's outfit with Breanna and Sandy`}>
              <ShowcasePost path="/showcase/magicantace-breanna-sandy">
                <ShowcasePost159 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/lunetius-walburga-tiberius-ensemble"
          element={
            <PageWrapper title={`Another view of the Lunetius-Walburga-Tiberius ensemble`}>
              <ShowcasePost path="/showcase/lunetius-walburga-tiberius-ensemble">
                <ShowcasePost160 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/lunetius-the-lacerna"
          element={
            <PageWrapper title={`Lunetius the lacerna`}>
              <ShowcasePost path="/showcase/lunetius-the-lacerna">
                <ShowcasePost161 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/lumira-leggings-with-cycling-chamois"
          element={
            <PageWrapper title={`Lumira leggings with cycling chamois`}>
              <ShowcasePost path="/showcase/lumira-leggings-with-cycling-chamois">
                <ShowcasePost162 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/lucy-by-xhex"
          element={
            <PageWrapper title={`Embroidered Lucy Pocket by Xhex`}>
              <ShowcasePost path="/showcase/lucy-by-xhex">
                <ShowcasePost163 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/lower-rise-ursula"
          element={
            <PageWrapper title={`Lower rise Ursula`}>
              <ShowcasePost path="/showcase/lower-rise-ursula">
                <ShowcasePost164 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/linnen-theo"
          element={
            <PageWrapper title={`Brown greyish linnen Theo trousers by joostdecock`}>
              <ShowcasePost path="/showcase/linnen-theo">
                <ShowcasePost165 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/linnen-jaeger-by-paul"
          element={
            <PageWrapper title={`Jaeger by Paul`}>
              <ShowcasePost path="/showcase/linnen-jaeger-by-paul">
                <ShowcasePost166 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/lightweight-waralees-for-summer"
          element={
            <PageWrapper title={`Lightweight Waralees for summer`}>
              <ShowcasePost path="/showcase/lightweight-waralees-for-summer">
                <ShowcasePost167 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/liberty-trayvon"
          element={
            <PageWrapper title={`A Trayvon tie in a Liberty silk by Victoria`}>
              <ShowcasePost path="/showcase/liberty-trayvon">
                <ShowcasePost168 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/latex-ursulas"
          element={
            <PageWrapper title={`Latex Ursulas`}>
              <ShowcasePost path="/showcase/latex-ursulas">
                <ShowcasePost169 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/lasermonkeys-modded-bruces"
          element={
            <PageWrapper title={`Lasermonkey's modded Bruces`}>
              <ShowcasePost path="/showcase/lasermonkeys-modded-bruces">
                <ShowcasePost170 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/just-peachy-shin-bee"
          element={
            <PageWrapper title={`Just Peachy Shin and Bee`}>
              <ShowcasePost path="/showcase/just-peachy-shin-bee">
                <ShowcasePost171 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/just-another-simon-shirt"
          element={
            <PageWrapper title={`Just another Simon shirt`}>
              <ShowcasePost path="/showcase/just-another-simon-shirt">
                <ShowcasePost172 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/joosts-most-recent-simon"
          element={
            <PageWrapper title={`Joost's most recent Simon`}>
              <ShowcasePost path="/showcase/joosts-most-recent-simon">
                <ShowcasePost173 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/johnnygaijins-simon-shirt"
          element={
            <PageWrapper title={`Johnnygaijin's first real sewing project, the Simon shirt`}>
              <ShowcasePost path="/showcase/johnnygaijins-simon-shirt">
                <ShowcasePost174 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/jaeger-by-roberta"
          element={
            <PageWrapper title={`Jaeger by Roberta`}>
              <ShowcasePost path="/showcase/jaeger-by-roberta">
                <ShowcasePost175 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/incidentally-mine"
          element={
            <PageWrapper title={`Hugo`}>
              <ShowcasePost path="/showcase/incidentally-mine">
                <ShowcasePost176 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/i-used-a-delicate-fabric-"
          element={
            <PageWrapper title={`My First Simone shirt for my Wife`}>
              <ShowcasePost path="/showcase/i-used-a-delicate-fabric-">
                <ShowcasePost177 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/husband-hugo"
          element={
            <PageWrapper title={`A hugo for the husband, by Sonia`}>
              <ShowcasePost path="/showcase/husband-hugo">
                <ShowcasePost178 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-with-cats"
          element={
            <PageWrapper title={`Hugo is better with cats`}>
              <ShowcasePost path="/showcase/hugo-with-cats">
                <ShowcasePost179 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-teagan-mashup"
          element={
            <PageWrapper title={`Hugo-Teagan Mashup`}>
              <ShowcasePost path="/showcase/hugo-teagan-mashup">
                <ShowcasePost180 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-saul"
          element={
            <PageWrapper title={`Black Hugo with Pink Ribbing by Saul`}>
              <ShowcasePost path="/showcase/hugo-saul">
                <ShowcasePost181 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-by-lainey"
          element={
            <PageWrapper title={`A hacked Hugo by Lainey`}>
              <ShowcasePost path="/showcase/hugo-by-lainey">
                <ShowcasePost182 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-by-karin"
          element={
            <PageWrapper title={`A hacked Hugo Hoodie by Karin`}>
              <ShowcasePost path="/showcase/hugo-by-karin">
                <ShowcasePost183 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-by-hellgy-shuttlecock"
          element={
            <PageWrapper title={`Hugo hoodie by Hellgy`}>
              <ShowcasePost path="/showcase/hugo-by-hellgy-shuttlecock">
                <ShowcasePost184 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-by-gaelle"
          element={
            <PageWrapper title={`Hugo by Gaëlle`}>
              <ShowcasePost path="/showcase/hugo-by-gaelle">
                <ShowcasePost185 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hugo-by-alan"
          element={
            <PageWrapper title={`Hugo by Alan`}>
              <ShowcasePost path="/showcase/hugo-by-alan">
                <ShowcasePost186 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/huey-by-paul"
          element={
            <PageWrapper title={`Huey by Paul`}>
              <ShowcasePost path="/showcase/huey-by-paul">
                <ShowcasePost187 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/huey-by-minty"
          element={
            <PageWrapper title={`Huey by Minty`}>
              <ShowcasePost path="/showcase/huey-by-minty">
                <ShowcasePost188 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/huey-by-hellgy-dinosaurs"
          element={
            <PageWrapper title={`Huey hoodie by Hellgy`}>
              <ShowcasePost path="/showcase/huey-by-hellgy-dinosaurs">
                <ShowcasePost189 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/houseoflief-lucy"
          element={
            <PageWrapper title={`Houseoflief Lucy Pocket`}>
              <ShowcasePost path="/showcase/houseoflief-lucy">
                <ShowcasePost190 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hortensia-by-wouter"
          element={
            <PageWrapper title={`Hortensia by Wouter`}>
              <ShowcasePost path="/showcase/hortensia-by-wouter">
                <ShowcasePost191 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hortensia-by-saber"
          element={
            <PageWrapper title={`Hortensia by Saber`}>
              <ShowcasePost path="/showcase/hortensia-by-saber">
                <ShowcasePost192 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/holmes-wool"
          element={
            <PageWrapper title={`A pair of woolen Holmes`}>
              <ShowcasePost path="/showcase/holmes-wool">
                <ShowcasePost193 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/high-vis-yuri"
          element={
            <PageWrapper title={`Hellgy's high vis Yuri hoodie (flashing lights GIFs in post)`}>
              <ShowcasePost path="/showcase/high-vis-yuri">
                <ShowcasePost194 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hi-the-shark-has-our-hearts"
          element={
            <PageWrapper title={`Hi the shark has our hearts`}>
              <ShowcasePost path="/showcase/hi-the-shark-has-our-hearts">
                <ShowcasePost195 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hi-by-nisaea"
          element={
            <PageWrapper title={`Hi by Nisaea`}>
              <ShowcasePost path="/showcase/hi-by-nisaea">
                <ShowcasePost196 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hi-by-halbmoki"
          element={
            <PageWrapper title={`Hi by halbmoki`}>
              <ShowcasePost path="/showcase/hi-by-halbmoki">
                <ShowcasePost197 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hi-by-gaelle"
          element={
            <PageWrapper title={`Hi by Gaëlle`}>
              <ShowcasePost path="/showcase/hi-by-gaelle">
                <ShowcasePost198 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hi-by-amelie"
          element={
            <PageWrapper title={`Hi by Amelie`}>
              <ShowcasePost path="/showcase/hi-by-amelie">
                <ShowcasePost199 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hellgys-hugo-hoodie"
          element={
            <PageWrapper title={`Hellgy's Hugo hoodie`}>
              <ShowcasePost path="/showcase/hellgys-hugo-hoodie">
                <ShowcasePost200 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hand-stitched-teagans-by-vili-with-explanation-of-the-stitches"
          element={
            <PageWrapper title={`Hand-stitched Teagans by Vili, with explanation of the stitches`}>
              <ShowcasePost path="/showcase/hand-stitched-teagans-by-vili-with-explanation-of-the-stitches">
                <ShowcasePost201 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/hand-sewn-test-of-florence"
          element={
            <PageWrapper title={`Hand-sewn test of Florence`}>
              <ShowcasePost path="/showcase/hand-sewn-test-of-florence">
                <ShowcasePost202 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/guin-gingham-simon"
          element={
            <PageWrapper title={`Guin's Gingham Lantern Simon`}>
              <ShowcasePost path="/showcase/guin-gingham-simon">
                <ShowcasePost203 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/gronhaj"
          element={
            <PageWrapper title={`Grönhaj by euphoric.cat`}>
              <ShowcasePost path="/showcase/gronhaj">
                <ShowcasePost204 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/grey-sven"
          element={
            <PageWrapper title={`Sven in grey terry A grey terry Sven`}>
              <ShowcasePost path="/showcase/grey-sven">
                <ShowcasePost205 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/green-wahid"
          element={
            <PageWrapper title={`A green Wahid waistcoat by Rose`}>
              <ShowcasePost path="/showcase/green-wahid">
                <ShowcasePost206 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/green-charlie-wahid"
          element={
            <PageWrapper title={`Green Charlie and Wahid Suit`}>
              <ShowcasePost path="/showcase/green-charlie-wahid">
                <ShowcasePost207 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/green-cathrin"
          element={
            <PageWrapper title={`A green 11-panel Cathrin corset`}>
              <ShowcasePost path="/showcase/green-cathrin">
                <ShowcasePost208 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/gender-euphoric-bruces"
          element={
            <PageWrapper title={`Gender euphoric Bruces`}>
              <ShowcasePost path="/showcase/gender-euphoric-bruces">
                <ShowcasePost209 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/frilly-paco"
          element={
            <PageWrapper title={`Silly frilly Paco shorts`}>
              <ShowcasePost path="/showcase/frilly-paco">
                <ShowcasePost210 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/french-terry-sven"
          element={
            <PageWrapper title={`The Sven sweater in a French Terry with little to no stretch`}>
              <ShowcasePost path="/showcase/french-terry-sven">
                <ShowcasePost211 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/foxy-sven"
          element={
            <PageWrapper title={`Foxy Sven Sweater`}>
              <ShowcasePost path="/showcase/foxy-sven">
                <ShowcasePost212 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/four-versions-of-otis-and-a-bonus-bob"
          element={
            <PageWrapper title={`Four versions of Otis and a bonus Bob`}>
              <ShowcasePost path="/showcase/four-versions-of-otis-and-a-bonus-bob">
                <ShowcasePost213 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/four-more-bruce-boxers-for-an-nb-kid"
          element={
            <PageWrapper title={`Four more Bruce boxers for an NB kid`}>
              <ShowcasePost path="/showcase/four-more-bruce-boxers-for-an-nb-kid">
                <ShowcasePost214 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/formal-aaron"
          element={
            <PageWrapper title={`A formal Aaron, for parties`}>
              <ShowcasePost path="/showcase/formal-aaron">
                <ShowcasePost215 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/fluffhaj"
          element={
            <PageWrapper title={`Fluffhaj`}>
              <ShowcasePost path="/showcase/fluffhaj">
                <ShowcasePost216 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/flowery-hawaiian-simon"
          element={
            <PageWrapper title={`Flowery Hawaiian Simon`}>
              <ShowcasePost path="/showcase/flowery-hawaiian-simon">
                <ShowcasePost217 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-lined-with-lasermonkey12s-favorite-dr-seuss-book"
          element={
            <PageWrapper title={`Florent lined with lasermonkey12's favorite Dr Seuss book`}>
              <ShowcasePost path="/showcase/florent-lined-with-lasermonkey12s-favorite-dr-seuss-book">
                <ShowcasePost218 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-cap-by-ferdi"
          element={
            <PageWrapper title={`Florent cap by Ferdi`}>
              <ShowcasePost path="/showcase/florent-cap-by-ferdi">
                <ShowcasePost219 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-by-wouter"
          element={
            <PageWrapper
              title={`A test of Florent to see if the pattern works for others, by Wouter.vdub`}
            >
              <ShowcasePost path="/showcase/florent-by-wouter">
                <ShowcasePost220 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-by-wim"
          element={
            <PageWrapper title={`A Florent flat cap by Wim`}>
              <ShowcasePost path="/showcase/florent-by-wim">
                <ShowcasePost221 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-by-michele"
          element={
            <PageWrapper title={`Florent by Michele Nel`}>
              <ShowcasePost path="/showcase/florent-by-michele">
                <ShowcasePost222 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-by-enno"
          element={
            <PageWrapper title={`Florent by Enno`}>
              <ShowcasePost path="/showcase/florent-by-enno">
                <ShowcasePost223 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-by-elske"
          element={
            <PageWrapper title={`Florent by Elske`}>
              <ShowcasePost path="/showcase/florent-by-elske">
                <ShowcasePost224 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-by-alexandre"
          element={
            <PageWrapper title={`Florent flat cap by Alexandre`}>
              <ShowcasePost path="/showcase/florent-by-alexandre">
                <ShowcasePost225 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florent-by-alberto"
          element={
            <PageWrapper title={`Alberto's double colour flat cap`}>
              <ShowcasePost path="/showcase/florent-by-alberto">
                <ShowcasePost226 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florence-jv"
          element={
            <PageWrapper title={`JV does Florence`}>
              <ShowcasePost path="/showcase/florence-jv">
                <ShowcasePost227 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/florence"
          element={
            <PageWrapper title={`Various Florence makers`}>
              <ShowcasePost path="/showcase/florence">
                <ShowcasePost228 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/floral-wahid"
          element={
            <PageWrapper title={`Wahid in a true floral fantasy!`}>
              <ShowcasePost path="/showcase/floral-wahid">
                <ShowcasePost229 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/floral-camoflaged-charlie-chinos"
          element={
            <PageWrapper title={`Floral "camouflaged" Charlie chinos`}>
              <ShowcasePost path="/showcase/floral-camoflaged-charlie-chinos">
                <ShowcasePost230 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/floral-bruce-boxer-briefs-by-william"
          element={
            <PageWrapper title={`Floral Bruce boxer briefs by William`}>
              <ShowcasePost path="/showcase/floral-bruce-boxer-briefs-by-william">
                <ShowcasePost231 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/floral-aaron"
          element={
            <PageWrapper title={`Floral Aaron`}>
              <ShowcasePost path="/showcase/floral-aaron">
                <ShowcasePost232 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/flat-front-bruces"
          element={
            <PageWrapper title={`Flat-front Bruces`}>
              <ShowcasePost path="/showcase/flat-front-bruces">
                <ShowcasePost233 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/first-version-dona-simone"
          element={
            <PageWrapper title={`The Simone (soon to be Dona!) shirt dress`}>
              <ShowcasePost path="/showcase/first-version-dona-simone">
                <ShowcasePost234 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/first-crux"
          element={
            <PageWrapper title={`First crux`}>
              <ShowcasePost path="/showcase/first-crux">
                <ShowcasePost235 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/fintastic-simon"
          element={
            <PageWrapper title={`A Fin-tastic Simon Shirt`}>
              <ShowcasePost path="/showcase/fintastic-simon">
                <ShowcasePost236 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/fighter-hoodie"
          element={
            <PageWrapper title={`The fighter hoodie: Hugo with a zip`}>
              <ShowcasePost path="/showcase/fighter-hoodie">
                <ShowcasePost237 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/fifis-second-simone"
          element={
            <PageWrapper title={`Fifi's second Simone shirt`}>
              <ShowcasePost path="/showcase/fifis-second-simone">
                <ShowcasePost238 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/fifis-paco-pjs"
          element={
            <PageWrapper title={`Fifi's Paco PJs`}>
              <ShowcasePost path="/showcase/fifis-paco-pjs">
                <ShowcasePost239 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/fifi-simone"
          element={
            <PageWrapper title={`Fifi's positively perfect purple Simone shirt`}>
              <ShowcasePost path="/showcase/fifi-simone">
                <ShowcasePost240 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ferdis-first-simon-shirt"
          element={
            <PageWrapper title={`Ferdi's first Simon shirt`}>
              <ShowcasePost path="/showcase/ferdis-first-simon-shirt">
                <ShowcasePost241 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/fantastic-four-hugo"
          element={
            <PageWrapper title={`A Fantastic Four themed Hugo`}>
              <ShowcasePost path="/showcase/fantastic-four-hugo">
                <ShowcasePost242 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/embroidered-opal-shortalls"
          element={
            <PageWrapper title={`Embroidered Opal Shortalls`}>
              <ShowcasePost path="/showcase/embroidered-opal-shortalls">
                <ShowcasePost243 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/ellafay-simon-shirt"
          element={
            <PageWrapper title={`Ellafay's Simon shirt`}>
              <ShowcasePost path="/showcase/ellafay-simon-shirt">
                <ShowcasePost244 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/duvet-trousers-ahoy"
          element={
            <PageWrapper title={`Duvet trousers ahoy!`}>
              <ShowcasePost path="/showcase/duvet-trousers-ahoy">
                <ShowcasePost245 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/drop-shoulder-sven"
          element={
            <PageWrapper title={`Drop Shoulder Sven`}>
              <ShowcasePost path="/showcase/drop-shoulder-sven">
                <ShowcasePost246 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/doll-waralee-pants"
          element={
            <PageWrapper title={`Doll Waralee pants`}>
              <ShowcasePost path="/showcase/doll-waralee-pants">
                <ShowcasePost247 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/doll-simone"
          element={
            <PageWrapper title={`A doll version of Simone`}>
              <ShowcasePost path="/showcase/doll-simone">
                <ShowcasePost248 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/doll-hugo"
          element={
            <PageWrapper title={`A doll-sized Hugo sweatshirt`}>
              <ShowcasePost path="/showcase/doll-hugo">
                <ShowcasePost249 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/doll-cathrin"
          element={
            <PageWrapper title={`A doll version of Cathrin`}>
              <ShowcasePost path="/showcase/doll-cathrin">
                <ShowcasePost250 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/diana-by-deby"
          element={
            <PageWrapper title={`Deby's sleeveless Diana`}>
              <ShowcasePost path="/showcase/diana-by-deby">
                <ShowcasePost251 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/denim-vest-devon-jacket"
          element={
            <PageWrapper title={`A devon jacket turn to vest`}>
              <ShowcasePost path="/showcase/denim-vest-devon-jacket">
                <ShowcasePost252 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/denim-florant"
          element={
            <PageWrapper title={`Sleek Denim Florant`}>
              <ShowcasePost path="/showcase/denim-florant">
                <ShowcasePost253 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/danyuljohnson-wahid-benjamin"
          element={
            <PageWrapper title={`danyuljohnson's brilliant Wahid and Benjamin`}>
              <ShowcasePost path="/showcase/danyuljohnson-wahid-benjamin">
                <ShowcasePost254 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/crux-for-my-daughter"
          element={
            <PageWrapper title={`A pair of crux pants for my daughter`}>
              <ShowcasePost path="/showcase/crux-for-my-daughter">
                <ShowcasePost255 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/creos-bella-body-block-with-tweaks"
          element={
            <PageWrapper title={`Creo's Bella body block with tweaks`}>
              <ShowcasePost path="/showcase/creos-bella-body-block-with-tweaks">
                <ShowcasePost256 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/corset-using-repurposed-denim"
          element={
            <PageWrapper title={`Corset using repurposed denim`}>
              <ShowcasePost path="/showcase/corset-using-repurposed-denim">
                <ShowcasePost257 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/cornelius-by-wouter"
          element={
            <PageWrapper title={`Cornelius by Wouter`}>
              <ShowcasePost path="/showcase/cornelius-by-wouter">
                <ShowcasePost258 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/cornelius-by-drew"
          element={
            <PageWrapper title={`Drew S.'s Cornelius`}>
              <ShowcasePost path="/showcase/cornelius-by-drew">
                <ShowcasePost259 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/cornelius-by-atightshipwreck"
          element={
            <PageWrapper title={`Cornelius cycling breeches by ATightShipwreck`}>
              <ShowcasePost path="/showcase/cornelius-by-atightshipwreck">
                <ShowcasePost260 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/corduroy-theo"
          element={
            <PageWrapper title={`Corduroy trousers for Gus, by Fabricated`}>
              <ShowcasePost path="/showcase/corduroy-theo">
                <ShowcasePost261 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/comixminx-shins"
          element={
            <PageWrapper title={`Shins by Comixminx`}>
              <ShowcasePost path="/showcase/comixminx-shins">
                <ShowcasePost262 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/colorful-hi-by-zag"
          element={
            <PageWrapper title={`Super Colorful Hi by Zag`}>
              <ShowcasePost path="/showcase/colorful-hi-by-zag">
                <ShowcasePost263 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/climbing-pants-for-my-climbing-buddy"
          element={
            <PageWrapper title={`Climbing pants for my climbing buddy`}>
              <ShowcasePost path="/showcase/climbing-pants-for-my-climbing-buddy">
                <ShowcasePost264 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/claire-does-sven"
          element={
            <PageWrapper title={`Sven by Claire`}>
              <ShowcasePost path="/showcase/claire-does-sven">
                <ShowcasePost265 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-shorts"
          element={
            <PageWrapper title={`Charlie shorts`}>
              <ShowcasePost path="/showcase/charlie-shorts">
                <ShowcasePost266 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-on-sorcha"
          element={
            <PageWrapper title={`Charlie on Sorcha`}>
              <ShowcasePost path="/showcase/charlie-on-sorcha">
                <ShowcasePost267 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-for-a-young-man-finding-his-fashion-sense"
          element={
            <PageWrapper title={`Charlie for a young man finding his fashion sense`}>
              <ShowcasePost path="/showcase/charlie-for-a-young-man-finding-his-fashion-sense">
                <ShowcasePost268 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-florent-benjamin-by-elske"
          element={
            <PageWrapper title={`Elske's FreeSewing outfit`}>
              <ShowcasePost path="/showcase/charlie-florent-benjamin-by-elske">
                <ShowcasePost269 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-by-karen"
          element={
            <PageWrapper title={`Purple Charlies`}>
              <ShowcasePost path="/showcase/charlie-by-karen">
                <ShowcasePost270 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-by-joost-2"
          element={
            <PageWrapper title={`Another Charlie by Joost`}>
              <ShowcasePost path="/showcase/charlie-by-joost-2">
                <ShowcasePost271 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-by-joost"
          element={
            <PageWrapper title={`Charlie by Joost`}>
              <ShowcasePost path="/showcase/charlie-by-joost">
                <ShowcasePost272 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/charlie-by-bob"
          element={
            <PageWrapper title={`Charlie by Bob3000`}>
              <ShowcasePost path="/showcase/charlie-by-bob">
                <ShowcasePost273 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/celestial-jett"
          element={
            <PageWrapper title={`Celestial-print Jett with white ribbing details`}>
              <ShowcasePost path="/showcase/celestial-jett">
                <ShowcasePost274 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/casual-pink-simon"
          element={
            <PageWrapper title={`Joost does Simon`}>
              <ShowcasePost path="/showcase/casual-pink-simon">
                <ShowcasePost275 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/carlton-coat-by-sewingdentist"
          element={
            <PageWrapper title={`Carlton coat by sewingdentist`}>
              <ShowcasePost path="/showcase/carlton-coat-by-sewingdentist">
                <ShowcasePost276 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/carlton-coat"
          element={
            <PageWrapper title={`Carlton coat`}>
              <ShowcasePost path="/showcase/carlton-coat">
                <ShowcasePost277 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/carlton-by-sanulleh"
          element={
            <PageWrapper title={`Carlton by Jim`}>
              <ShowcasePost path="/showcase/carlton-by-sanulleh">
                <ShowcasePost278 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/carlton-by-rudy"
          element={
            <PageWrapper title={`Carlton coat by Rudy`}>
              <ShowcasePost path="/showcase/carlton-by-rudy">
                <ShowcasePost279 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/carlton-by-em"
          element={
            <PageWrapper title={`Em's cool Carlton coat`}>
              <ShowcasePost path="/showcase/carlton-by-em">
                <ShowcasePost280 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/carlton-by-charlotte"
          element={
            <PageWrapper title={`Carlton by Charlotte`}>
              <ShowcasePost path="/showcase/carlton-by-charlotte">
                <ShowcasePost281 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/carlton-by-boris"
          element={
            <PageWrapper title={`Classic Carlton by Boris`}>
              <ShowcasePost path="/showcase/carlton-by-boris">
                <ShowcasePost282 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/burgundy-florent"
          element={
            <PageWrapper title={`Burgundy Florent`}>
              <ShowcasePost path="/showcase/burgundy-florent">
                <ShowcasePost283 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bulbasaur-huey"
          element={
            <PageWrapper title={`A Bulbasaur Huey Hoodie Hack`}>
              <ShowcasePost path="/showcase/bulbasaur-huey">
                <ShowcasePost284 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruces-by-paul"
          element={
            <PageWrapper title={`Bruces by Paul`}>
              <ShowcasePost path="/showcase/bruces-by-paul">
                <ShowcasePost285 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-with-a-flat-front-and-lengthened-legs"
          element={
            <PageWrapper title={`Bruce with a flat front and lengthened legs`}>
              <ShowcasePost path="/showcase/bruce-with-a-flat-front-and-lengthened-legs">
                <ShowcasePost286 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-three-pack"
          element={
            <PageWrapper title={`A Bruce three-pack`}>
              <ShowcasePost path="/showcase/bruce-three-pack">
                <ShowcasePost287 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-on-doll"
          element={
            <PageWrapper title={`Bruce on this doll because why not?`}>
              <ShowcasePost path="/showcase/bruce-on-doll">
                <ShowcasePost288 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-included"
          element={
            <PageWrapper title={`Bruce Boxer briefs with included waistband`}>
              <ShowcasePost path="/showcase/bruce-included">
                <ShowcasePost289 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-by-william"
          element={
            <PageWrapper title={`Bruce with Fly by William`}>
              <ShowcasePost path="/showcase/bruce-by-william">
                <ShowcasePost290 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-by-victoria"
          element={
            <PageWrapper title={`A shorter version of Bruce`}>
              <ShowcasePost path="/showcase/bruce-by-victoria">
                <ShowcasePost291 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-by-ferdi"
          element={
            <PageWrapper title={`Bruce by Ferdi`}>
              <ShowcasePost path="/showcase/bruce-by-ferdi">
                <ShowcasePost292 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-by-clolimb"
          element={
            <PageWrapper title={`Bruce by CloLimb`}>
              <ShowcasePost path="/showcase/bruce-by-clolimb">
                <ShowcasePost293 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-by-bjeppson"
          element={
            <PageWrapper title={`Bruce by bjeppson`}>
              <ShowcasePost path="/showcase/bruce-by-bjeppson">
                <ShowcasePost294 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-boxer-briefs-by-gaelle"
          element={
            <PageWrapper title={`Bruce boxer briefs by Gaëlle`}>
              <ShowcasePost path="/showcase/bruce-boxer-briefs-by-gaelle">
                <ShowcasePost295 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bruce-and-aaron-set-by-ogredandy"
          element={
            <PageWrapper title={`Bruce and Aaron set by ogredandy`}>
              <ShowcasePost path="/showcase/bruce-and-aaron-set-by-ogredandy">
                <ShowcasePost296 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/brown-geometric-simon"
          element={
            <PageWrapper title={`A brown geometric Simon`}>
              <ShowcasePost path="/showcase/brown-geometric-simon">
                <ShowcasePost297 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/brian-by-stefan-4"
          element={
            <PageWrapper title={`Stefan makes a T-shirt based on Brian 4/4`}>
              <ShowcasePost path="/showcase/brian-by-stefan-4">
                <ShowcasePost298 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/brian-by-stefan-3"
          element={
            <PageWrapper title={`Stefan makes a T-shirt based on Brian 3/4`}>
              <ShowcasePost path="/showcase/brian-by-stefan-3">
                <ShowcasePost299 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/brian-by-stefan-2"
          element={
            <PageWrapper title={`Stefan makes a T-shirt based on Brian 2/4`}>
              <ShowcasePost path="/showcase/brian-by-stefan-2">
                <ShowcasePost300 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/brian-by-stefan-1"
          element={
            <PageWrapper title={`Stefan makes a T-shirt based on Brian 1/4`}>
              <ShowcasePost path="/showcase/brian-by-stefan-1">
                <ShowcasePost301 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/brian-by-eric"
          element={
            <PageWrapper title={`Hoodie based on the Brian body block`}>
              <ShowcasePost path="/showcase/brian-by-eric">
                <ShowcasePost302 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/breanna-dress-by-andrea-cretu"
          element={
            <PageWrapper title={`Breanna dress by Andrea Cretu`}>
              <ShowcasePost path="/showcase/breanna-dress-by-andrea-cretu">
                <ShowcasePost303 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/brazenedminstrel-double-ws"
          element={
            <PageWrapper title={`Waralees and Wahid by brazenedMinstrel`}>
              <ShowcasePost path="/showcase/brazenedminstrel-double-ws">
                <ShowcasePost304 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bound-wahid"
          element={
            <PageWrapper title={`A Wahid Waistcoat with bound buttonholes`}>
              <ShowcasePost path="/showcase/bound-wahid">
                <ShowcasePost305 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bob3000-chore-coat"
          element={
            <PageWrapper title={`Bob3000's hand made chore coat based on Brian`}>
              <ShowcasePost path="/showcase/bob3000-chore-coat">
                <ShowcasePost306 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bob-bibs-by-duck"
          element={
            <PageWrapper title={`Bob bibs by Duck`}>
              <ShowcasePost path="/showcase/bob-bibs-by-duck">
                <ShowcasePost307 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/blue-wahid-by-bjeppson"
          element={
            <PageWrapper title={`A blue striped Wahid by bjeppson`}>
              <ShowcasePost path="/showcase/blue-wahid-by-bjeppson">
                <ShowcasePost308 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/blue-theo"
          element={
            <PageWrapper title={`Blue cotton Theo trousers by joost`}>
              <ShowcasePost path="/showcase/blue-theo">
                <ShowcasePost309 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/blue-simon"
          element={
            <PageWrapper title={`A blue Simon shirt by feelingmyoats`}>
              <ShowcasePost path="/showcase/blue-simon">
                <ShowcasePost310 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/blue-geometric-simon"
          element={
            <PageWrapper title={`A blue geometric Simon`}>
              <ShowcasePost path="/showcase/blue-geometric-simon">
                <ShowcasePost311 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/blouse-without-collar-in-cotton-batik-fabric"
          element={
            <PageWrapper title={`blouse without collar in cotton batik fabric.`}>
              <ShowcasePost path="/showcase/blouse-without-collar-in-cotton-batik-fabric">
                <ShowcasePost312 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bleach-dyed-bruce"
          element={
            <PageWrapper title={`Bleach dyed Bruce by Reanna`}>
              <ShowcasePost path="/showcase/bleach-dyed-bruce">
                <ShowcasePost313 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/black-hugo"
          element={
            <PageWrapper title={`A black hugo hoodie by Natalie`}>
              <ShowcasePost path="/showcase/black-hugo">
                <ShowcasePost314 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/black-bruce"
          element={
            <PageWrapper title={`Black boxers by Judy`}>
              <ShowcasePost path="/showcase/black-bruce">
                <ShowcasePost315 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bibi"
          element={
            <PageWrapper title={`A Bibi shirt with long sleeves`}>
              <ShowcasePost path="/showcase/bibi">
                <ShowcasePost316 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/benjamin-by-rika"
          element={
            <PageWrapper title={`Benjamin bowtie by Rika`}>
              <ShowcasePost path="/showcase/benjamin-by-rika">
                <ShowcasePost317 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/benjamin-by-anto"
          element={
            <PageWrapper title={`Bow tie by Anto`}>
              <ShowcasePost path="/showcase/benjamin-by-anto">
                <ShowcasePost318 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bella-sandy-by-ts"
          element={
            <PageWrapper title={`A Celestial Sanderella`}>
              <ShowcasePost path="/showcase/bella-sandy-by-ts">
                <ShowcasePost319 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bella-by-karen"
          element={
            <PageWrapper title={`Bella by Karen`}>
              <ShowcasePost path="/showcase/bella-by-karen">
                <ShowcasePost320 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bella-by-deby"
          element={
            <PageWrapper title={`Deby's FreeSewing creations based on Simon and Bella`}>
              <ShowcasePost path="/showcase/bella-by-deby">
                <ShowcasePost321 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bella-by-bumblebunch"
          element={
            <PageWrapper title={`Bumblebunch's dress based on the Bella block`}>
              <ShowcasePost path="/showcase/bella-by-bumblebunch">
                <ShowcasePost322 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bella-block"
          element={
            <PageWrapper title={`Bella bodice block`}>
              <ShowcasePost path="/showcase/bella-block">
                <ShowcasePost323 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bee-teagan"
          element={
            <PageWrapper title={`A bee-utiful Teagan in woven fabric`}>
              <ShowcasePost path="/showcase/bee-teagan">
                <ShowcasePost324 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/bee-by-ts"
          element={
            <PageWrapper title={`Bee with Cross-Back Ties`}>
              <ShowcasePost path="/showcase/bee-by-ts">
                <ShowcasePost325 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/baby-sven-sweatshirt"
          element={
            <PageWrapper title={`Baby Sven sweatshirt`}>
              <ShowcasePost path="/showcase/baby-sven-sweatshirt">
                <ShowcasePost326 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/baby-paco-pants"
          element={
            <PageWrapper title={`Baby Paco pants`}>
              <ShowcasePost path="/showcase/baby-paco-pants">
                <ShowcasePost327 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/audreyyy-teagan-titan"
          element={
            <PageWrapper title={`Audreyyy's fantastic Teagan shirt and Titan pant`}>
              <ShowcasePost path="/showcase/audreyyy-teagan-titan">
                <ShowcasePost328 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/aorions-first-short-sleeve-simon"
          element={
            <PageWrapper title={`Aorion's first short sleeve Simon`}>
              <ShowcasePost path="/showcase/aorions-first-short-sleeve-simon">
                <ShowcasePost329 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/aorion-diana"
          element={
            <PageWrapper title={`Aorion's Diana shirt for their wife`}>
              <ShowcasePost path="/showcase/aorion-diana">
                <ShowcasePost330 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/another-splendid-simon"
          element={
            <PageWrapper title={`Another splendid Simon shirt by Ferdi`}>
              <ShowcasePost path="/showcase/another-splendid-simon">
                <ShowcasePost331 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/another-day-another-bruce"
          element={
            <PageWrapper title={`Another day, another Bruce`}>
              <ShowcasePost path="/showcase/another-day-another-bruce">
                <ShowcasePost332 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/anora-bee"
          element={
            <PageWrapper title={`A bee bikini made by Anora`}>
              <ShowcasePost path="/showcase/anora-bee">
                <ShowcasePost333 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/anneke-huey-grey"
          element={
            <PageWrapper title={`Another grey Huey by Anneke Caramin`}>
              <ShowcasePost path="/showcase/anneke-huey-grey">
                <ShowcasePost334 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/anneke-huey-black"
          element={
            <PageWrapper title={`A Black Huey by Anneke`}>
              <ShowcasePost path="/showcase/anneke-huey-black">
                <ShowcasePost335 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/anneke-huey"
          element={
            <PageWrapper title={`A grey Huey by Anneke Caramin`}>
              <ShowcasePost path="/showcase/anneke-huey">
                <ShowcasePost336 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/anchor-simon"
          element={
            <PageWrapper title={`Simon shirt with pocket ⚓️ `}>
              <ShowcasePost path="/showcase/anchor-simon">
                <ShowcasePost337 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/an-otter-ly-delightful-sven-sweatshirt"
          element={
            <PageWrapper title={`An otter-ly delightful Sven sweatshirt`}>
              <ShowcasePost path="/showcase/an-otter-ly-delightful-sven-sweatshirt">
                <ShowcasePost338 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/an-initial-sample-of-aaron-for-comixminxs-kid"
          element={
            <PageWrapper title={`An initial sample of Aaron for comixminx's kid`}>
              <ShowcasePost path="/showcase/an-initial-sample-of-aaron-for-comixminxs-kid">
                <ShowcasePost339 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/an-early-uma"
          element={
            <PageWrapper title={`An early Uma`}>
              <ShowcasePost path="/showcase/an-early-uma">
                <ShowcasePost340 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/an-early-bee-bikini-top"
          element={
            <PageWrapper title={`An early Bee bikini top`}>
              <ShowcasePost path="/showcase/an-early-bee-bikini-top">
                <ShowcasePost341 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/an-aaron-undershirt-by-lasermonkey12"
          element={
            <PageWrapper title={`An Aaron undershirt by lasermonkey12`}>
              <ShowcasePost path="/showcase/an-aaron-undershirt-by-lasermonkey12">
                <ShowcasePost342 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/albert-by-wouter"
          element={
            <PageWrapper
              title={`The first version of albert, made for his daughter, by Wouter.vdub`}
            >
              <ShowcasePost path="/showcase/albert-by-wouter">
                <ShowcasePost343 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/albert-apron-from-old-dyed-curtains"
          element={
            <PageWrapper title={`Albert apron from old dyed curtains`}>
              <ShowcasePost path="/showcase/albert-apron-from-old-dyed-curtains">
                <ShowcasePost344 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/albert-apron-by-saber007s-son"
          element={
            <PageWrapper title={`Albert Apron by Saber.007's son`}>
              <ShowcasePost path="/showcase/albert-apron-by-saber007s-son">
                <ShowcasePost345 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/albert-apron-by-links147"
          element={
            <PageWrapper title={`Albert apron by Links147`}>
              <ShowcasePost path="/showcase/albert-apron-by-links147">
                <ShowcasePost346 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/albert-apron-by-brady376"
          element={
            <PageWrapper title={`Albert apron by Brady376`}>
              <ShowcasePost path="/showcase/albert-apron-by-brady376">
                <ShowcasePost347 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/airline-blanket-sven"
          element={
            <PageWrapper title={`A Sven made out of two airline blankets`}>
              <ShowcasePost path="/showcase/airline-blanket-sven">
                <ShowcasePost348 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/aaron-on-a-not-me-sized-dress-form-by-braveness23"
          element={
            <PageWrapper title={`Aaron on a not-me sized dress form by braveness23`}>
              <ShowcasePost path="/showcase/aaron-on-a-not-me-sized-dress-form-by-braveness23">
                <ShowcasePost349 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/aaron-dress-by-ts"
          element={
            <PageWrapper title={`Aaron modified to a dress`}>
              <ShowcasePost path="/showcase/aaron-dress-by-ts">
                <ShowcasePost350 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/aaron-by-joost"
          element={
            <PageWrapper title={`Joost does Aaron`}>
              <ShowcasePost path="/showcase/aaron-by-joost">
                <ShowcasePost351 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/aaron-a-shirt-by-pecatrix"
          element={
            <PageWrapper title={`Aaron A-shirt by pecatrix`}>
              <ShowcasePost path="/showcase/aaron-a-shirt-by-pecatrix">
                <ShowcasePost352 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/aaron-a-shirt-by-gaelle"
          element={
            <PageWrapper title={`Aaron A-shirt by Gaëlle`}>
              <ShowcasePost path="/showcase/aaron-a-shirt-by-gaelle">
                <ShowcasePost353 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-wearable-sandy-muslin"
          element={
            <PageWrapper title={`A wearable Sandy muslin`}>
              <ShowcasePost path="/showcase/a-wearable-sandy-muslin">
                <ShowcasePost354 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-warm-weather-pair-of-waralees"
          element={
            <PageWrapper title={`A warm weather pair of Waralees`}>
              <ShowcasePost path="/showcase/a-warm-weather-pair-of-waralees">
                <ShowcasePost355 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-very-modified-yuri"
          element={
            <PageWrapper title={`A very modified Yuri`}>
              <ShowcasePost path="/showcase/a-very-modified-yuri">
                <ShowcasePost356 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-top-based-on-sven-with-the-hood-of-hugo"
          element={
            <PageWrapper title={`A top based on Sven with the hood of Hugo`}>
              <ShowcasePost path="/showcase/a-top-based-on-sven-with-the-hood-of-hugo">
                <ShowcasePost357 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-tiny-albert-apron"
          element={
            <PageWrapper title={`A tiny Albert apron`}>
              <ShowcasePost path="/showcase/a-tiny-albert-apron">
                <ShowcasePost358 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-tamiko-top"
          element={
            <PageWrapper title={`A Tamiko top`}>
              <ShowcasePost path="/showcase/a-tamiko-top">
                <ShowcasePost359 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-sturdy-albert-apron-by-ojensen"
          element={
            <PageWrapper title={`A sturdy Albert apron by ojensen`}>
              <ShowcasePost path="/showcase/a-sturdy-albert-apron-by-ojensen">
                <ShowcasePost360 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-squid-friend-for-octopus"
          element={
            <PageWrapper title={`A squid friend for octopus`}>
              <ShowcasePost path="/showcase/a-squid-friend-for-octopus">
                <ShowcasePost361 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-simone-sandy-mashup-with-a-handkerchief-hem-by-rockerkitten"
          element={
            <PageWrapper title={`A Simone + Sandy mashup with a handkerchief hem by RockerKitten`}>
              <ShowcasePost path="/showcase/a-simone-sandy-mashup-with-a-handkerchief-hem-by-rockerkitten">
                <ShowcasePost362 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-shortened-penelope"
          element={
            <PageWrapper title={`A shortened Penelope`}>
              <ShowcasePost path="/showcase/a-shortened-penelope">
                <ShowcasePost363 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-short-sleeved-simon-with-bonus-charlie-and-florent"
          element={
            <PageWrapper title={`A short-sleeved Simon with bonus Charlie and Florent`}>
              <ShowcasePost path="/showcase/a-short-sleeved-simon-with-bonus-charlie-and-florent">
                <ShowcasePost364 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-short-sleeved-simon-by-carcface"
          element={
            <PageWrapper title={`A short-sleeved Simon by Carcface`}>
              <ShowcasePost path="/showcase/a-short-sleeved-simon-by-carcface">
                <ShowcasePost365 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-noble-top-for-the-renaissance-festival"
          element={
            <PageWrapper title={`A Noble top for the Renaissance Festival`}>
              <ShowcasePost path="/showcase/a-noble-top-for-the-renaissance-festival">
                <ShowcasePost366 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-modified-holmes"
          element={
            <PageWrapper title={`A modified Holmes`}>
              <ShowcasePost path="/showcase/a-modified-holmes">
                <ShowcasePost367 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-mock-up-of-titan-with-the-fit-to-knee-option-enabled"
          element={
            <PageWrapper title={`A mock-up of Titan with the fit-to-knee option enabled`}>
              <ShowcasePost path="/showcase/a-mock-up-of-titan-with-the-fit-to-knee-option-enabled">
                <ShowcasePost368 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-mini-hi-with-embroidered-eyes"
          element={
            <PageWrapper title={`A mini-Hi with embroidered eyes`}>
              <ShowcasePost path="/showcase/a-mini-hi-with-embroidered-eyes">
                <ShowcasePost369 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-lovely-reversible-tristan-top-by-paula"
          element={
            <PageWrapper title={`A lovely reversible Tristan Top by Paula`}>
              <ShowcasePost path="/showcase/a-lovely-reversible-tristan-top-by-paula">
                <ShowcasePost370 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-lovely-lucy"
          element={
            <PageWrapper title={`A lovely Lucy tie-on pocket`}>
              <ShowcasePost path="/showcase/a-lovely-lucy">
                <ShowcasePost371 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-lined-tristan-top-with-front-lacing"
          element={
            <PageWrapper title={`A lined Tristan top with front lacing`}>
              <ShowcasePost path="/showcase/a-lined-tristan-top-with-front-lacing">
                <ShowcasePost372 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-jersey-huey-hoodie"
          element={
            <PageWrapper title={`A jersey Huey hoodie`}>
              <ShowcasePost path="/showcase/a-jersey-huey-hoodie">
                <ShowcasePost373 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-jaeger-and-charlie-set"
          element={
            <PageWrapper title={`A Jaeger and Charlie set`}>
              <ShowcasePost path="/showcase/a-jaeger-and-charlie-set">
                <ShowcasePost374 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-handsome-simon-by-ogredandy"
          element={
            <PageWrapper title={`A handsome Simon by ogredandy`}>
              <ShowcasePost path="/showcase/a-handsome-simon-by-ogredandy">
                <ShowcasePost375 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-full-body-onyx-swimsuit-with-swim-skirt"
          element={
            <PageWrapper title={`A full body Onyx swimsuit with swim skirt`}>
              <ShowcasePost path="/showcase/a-full-body-onyx-swimsuit-with-swim-skirt">
                <ShowcasePost376 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-flat-fronted-bruce"
          element={
            <PageWrapper title={`A flat-fronted Bruce`}>
              <ShowcasePost path="/showcase/a-flat-fronted-bruce">
                <ShowcasePost377 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-fantastic-outfit-featuring-teagan-simon-and-cornelius"
          element={
            <PageWrapper title={`A fantastic outfit featuring Teagan, Simon, and Cornelius`}>
              <ShowcasePost path="/showcase/a-fantastic-outfit-featuring-teagan-simon-and-cornelius">
                <ShowcasePost378 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-dinosaur-themed-aaron-with-some-customizations"
          element={
            <PageWrapper title={`A dinosaur-themed Aaron with some customizations`}>
              <ShowcasePost path="/showcase/a-dinosaur-themed-aaron-with-some-customizations">
                <ShowcasePost379 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-delightfully-drapey-teagan-by-lasermonkey12"
          element={
            <PageWrapper title={`A delightfully drapey Teagan by lasermonkey12`}>
              <ShowcasePost path="/showcase/a-delightfully-drapey-teagan-by-lasermonkey12">
                <ShowcasePost380 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-dapper-man-in-dark-wool"
          element={
            <PageWrapper title={`A dapper man in dark wool`}>
              <ShowcasePost path="/showcase/a-dapper-man-in-dark-wool">
                <ShowcasePost381 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-couple-short-sleeved-simons-by-laser"
          element={
            <PageWrapper title={`A couple short-sleeved Simons by laser`}>
              <ShowcasePost path="/showcase/a-couple-short-sleeved-simons-by-laser">
                <ShowcasePost382 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-charming-small-lucy-by-moderndragon"
          element={
            <PageWrapper title={`A charming small Lucy by moderndragon`}>
              <ShowcasePost path="/showcase/a-charming-small-lucy-by-moderndragon">
                <ShowcasePost383 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/a-casual-test-of-noble"
          element={
            <PageWrapper title={`A casual test of Noble`}>
              <ShowcasePost path="/showcase/a-casual-test-of-noble">
                <ShowcasePost384 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/3d-skully"
          element={
            <PageWrapper title={`Our beloved Skully now available in 3d`}>
              <ShowcasePost path="/showcase/3d-skully">
                <ShowcasePost385 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/showcase/100percent-full-sandy-by-lasermonkey12"
          element={
            <PageWrapper title={`100% full Sandy by lasermonkey12`}>
              <ShowcasePost path="/showcase/100percent-full-sandy-by-lasermonkey12">
                <ShowcasePost386 />
              </ShowcasePost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2026q2"
          element={
            <PageWrapper title={`2026 Spring edition`}>
              <NewsletterPost path="/newsletter/2026q2">
                <NewsletterPost1 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2026q1"
          element={
            <PageWrapper title={`2026 Winter edition`}>
              <NewsletterPost path="/newsletter/2026q1">
                <NewsletterPost2 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2025q4"
          element={
            <PageWrapper title={`2025 Autumn edition`}>
              <NewsletterPost path="/newsletter/2025q4">
                <NewsletterPost3 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2025q3"
          element={
            <PageWrapper title={`2025 Summer edition`}>
              <NewsletterPost path="/newsletter/2025q3">
                <NewsletterPost4 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2025q2"
          element={
            <PageWrapper title={`2025 Spring edition`}>
              <NewsletterPost path="/newsletter/2025q2">
                <NewsletterPost5 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2025q1"
          element={
            <PageWrapper title={`2025 Winter edition`}>
              <NewsletterPost path="/newsletter/2025q1">
                <NewsletterPost6 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2024q4"
          element={
            <PageWrapper title={`2024 Autumn edition`}>
              <NewsletterPost path="/newsletter/2024q4">
                <NewsletterPost7 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2024q3"
          element={
            <PageWrapper title={`2024 Summer edition`}>
              <NewsletterPost path="/newsletter/2024q3">
                <NewsletterPost8 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2024q2"
          element={
            <PageWrapper title={`2024 Spring edition`}>
              <NewsletterPost path="/newsletter/2024q2">
                <NewsletterPost9 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2024q1"
          element={
            <PageWrapper title={`2024 Winter edition`}>
              <NewsletterPost path="/newsletter/2024q1">
                <NewsletterPost10 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2023q4"
          element={
            <PageWrapper title={`2023 Autumn edition`}>
              <NewsletterPost path="/newsletter/2023q4">
                <NewsletterPost11 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2023q3"
          element={
            <PageWrapper title={`2023 Summer edition`}>
              <NewsletterPost path="/newsletter/2023q3">
                <NewsletterPost12 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2023q2"
          element={
            <PageWrapper title={`2023 Spring edition`}>
              <NewsletterPost path="/newsletter/2023q2">
                <NewsletterPost13 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2023q1"
          element={
            <PageWrapper title={`2023 Winter edition`}>
              <NewsletterPost path="/newsletter/2023q1">
                <NewsletterPost14 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2022q4"
          element={
            <PageWrapper title={`2022 Autumn edition`}>
              <NewsletterPost path="/newsletter/2022q4">
                <NewsletterPost15 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2022q3"
          element={
            <PageWrapper title={`2022 Summer edition`}>
              <NewsletterPost path="/newsletter/2022q3">
                <NewsletterPost16 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2022q2"
          element={
            <PageWrapper title={`2022 Spring edition`}>
              <NewsletterPost path="/newsletter/2022q2">
                <NewsletterPost17 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2022q1"
          element={
            <PageWrapper title={`2022 Winter edition`}>
              <NewsletterPost path="/newsletter/2022q1">
                <NewsletterPost18 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2021q4"
          element={
            <PageWrapper title={`2021 Fall edition`}>
              <NewsletterPost path="/newsletter/2021q4">
                <NewsletterPost19 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2021q3"
          element={
            <PageWrapper title={`2021 Summer edition`}>
              <NewsletterPost path="/newsletter/2021q3">
                <NewsletterPost20 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
        <Route
          path="/newsletter/2021q2"
          element={
            <PageWrapper title={`2021 Spring edition`}>
              <NewsletterPost path="/newsletter/2021q2">
                <NewsletterPost21 />
              </NewsletterPost>
            </PageWrapper>
          }
        />
      </Routes>
    </Suspense>
  )
}
