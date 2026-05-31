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

// Auto-generated Routes
export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        {/* Home & misc */}
        <Route path="/" element={<HomePage />} />
        <Route path="/theme" element={<ThemePage />} />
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
      </Routes>
    </Suspense>
  )
}
