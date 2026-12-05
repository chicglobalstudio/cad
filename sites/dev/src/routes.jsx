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
import { MdxWrapper } from 'components/Mdx'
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

const tags = {}

/*
 * Helper to lazy-load page components
 */
const page = (loader) =>
  lazy(async () => {
    const { default: Content, toc = [], frontmatter = {} } = await loader()

    return {
      default: (props) => (
        <PageWrapper toc={toc} frontmatter={frontmatter} {...props}>
          <MdxWrapper toc={toc} frontmatter={frontmatter} {...props}>
            <Content toc={toc} frontmatter={frontmatter} {...props} />
          </MdxWrapper>
        </PageWrapper>
      ),
    }
  })

// Auto-generated Imports
// Home & misc pages
const HomePage = page(() => import('pages/index.jsx'))
const SitemapPage = page(() => import('pages/sitemap.jsx'))
const Tutorials = page(() => import('pages/tutorials/index.mdx'))
const Reference = page(() => import('pages/reference/index.mdx'))
const Guides = page(() => import('pages/guides/index.mdx'))
const Howtos = page(() => import('pages/howtos/index.mdx'))
const TutorialsPatterndesign = page(() => import('pages/tutorials/pattern-design/index.mdx'))
const TutorialsGit = page(() => import('pages/tutorials/git/index.mdx'))
const TutorialsGettingstartedmac = page(
  () => import('pages/tutorials/getting-started-mac/index.mdx')
)
const TutorialsGettingstartedwindows = page(
  () => import('pages/tutorials/getting-started-windows/index.mdx')
)
const TutorialsGettingstartedlinux = page(
  () => import('pages/tutorials/getting-started-linux/index.mdx')
)
const ReferenceStoremethods = page(() => import('pages/reference/store-methods/index.mdx'))
const ReferenceSnippets = page(() => import('pages/reference/snippets/index.mdx'))
const ReferenceSettings = page(() => import('pages/reference/settings/index.mdx'))
const ReferencePlugins = page(() => import('pages/reference/plugins/index.mdx'))
const ReferencePackages = page(() => import('pages/reference/packages/index.mdx'))
const ReferenceMeasurements = page(() => import('pages/reference/measurements/index.mdx'))
const ReferenceMacros = page(() => import('pages/reference/macros/index.mdx'))
const ReferenceHooks = page(() => import('pages/reference/hooks/index.mdx'))
const ReferenceCss = page(() => import('pages/reference/css/index.mdx'))
const ReferenceBackend = page(() => import('pages/reference/backend/index.mdx'))
const ReferenceApi = page(() => import('pages/reference/api/index.mdx'))
const GuidesPrerequisites = page(() => import('pages/guides/prerequisites/index.mdx'))
const GuidesPlugins = page(() => import('pages/guides/plugins/index.mdx'))
const GuidesFaq = page(() => import('pages/guides/faq/index.mdx'))
const GuidesDesigns = page(() => import('pages/guides/designs/index.mdx'))
const GuidesCodeofconduct = page(() => import('pages/guides/code-of-conduct/index.mdx'))
const GuidesBestpractices = page(() => import('pages/guides/best-practices/index.mdx'))
const HowtosHelp = page(() => import('pages/howtos/help/index.mdx'))
const HowtosGit = page(() => import('pages/howtos/git/index.mdx'))
const HowtosEnvironments = page(() => import('pages/howtos/environments/index.mdx'))
const HowtosEditors = page(() => import('pages/howtos/editors/index.mdx'))
const HowtosDesign = page(() => import('pages/howtos/design/index.mdx'))
const HowtosCode = page(() => import('pages/howtos/code/index.mdx'))
const TutorialsPatterndesignPart3 = page(
  () => import('pages/tutorials/pattern-design/part3/index.mdx')
)
const TutorialsPatterndesignPart2 = page(
  () => import('pages/tutorials/pattern-design/part2/index.mdx')
)
const TutorialsPatterndesignPart1 = page(
  () => import('pages/tutorials/pattern-design/part1/index.mdx')
)
const TutorialsGitVideo = page(() => import('pages/tutorials/git/video/index.mdx'))
const TutorialsGitAudio = page(() => import('pages/tutorials/git/audio/index.mdx'))
const TutorialsGettingstartedmacNodeversions = page(
  () => import('pages/tutorials/getting-started-mac/node-versions/index.mdx')
)
const TutorialsGettingstartedmacInstallingxcode = page(
  () => import('pages/tutorials/getting-started-mac/installing-xcode/index.mdx')
)
const TutorialsGettingstartedmacInstallingnvm = page(
  () => import('pages/tutorials/getting-started-mac/installing-nvm/index.mdx')
)
const TutorialsGettingstartedmacInstallingnode = page(
  () => import('pages/tutorials/getting-started-mac/installing-node/index.mdx')
)
const TutorialsGettingstartedmacDevstart = page(
  () => import('pages/tutorials/getting-started-mac/dev-start/index.mdx')
)
const TutorialsGettingstartedmacDevsetup = page(
  () => import('pages/tutorials/getting-started-mac/dev-setup/index.mdx')
)
const TutorialsGettingstartedlinuxNodeversions = page(
  () => import('pages/tutorials/getting-started-linux/node-versions/index.mdx')
)
const TutorialsGettingstartedlinuxInstallingnvm = page(
  () => import('pages/tutorials/getting-started-linux/installing-nvm/index.mdx')
)
const TutorialsGettingstartedlinuxInstallingnode = page(
  () => import('pages/tutorials/getting-started-linux/installing-node/index.mdx')
)
const TutorialsGettingstartedlinuxDevstart = page(
  () => import('pages/tutorials/getting-started-linux/dev-start/index.mdx')
)
const TutorialsGettingstartedlinuxDevsetup = page(
  () => import('pages/tutorials/getting-started-linux/dev-setup/index.mdx')
)
const ReferenceStoremethodsUnflag_warn = page(
  () => import('pages/reference/store-methods/unflag.warn/index.mdx')
)
const ReferenceStoremethodsUnflag_tip = page(
  () => import('pages/reference/store-methods/unflag.tip/index.mdx')
)
const ReferenceStoremethodsUnflag_preset = page(
  () => import('pages/reference/store-methods/unflag.preset/index.mdx')
)
const ReferenceStoremethodsUnflag_note = page(
  () => import('pages/reference/store-methods/unflag.note/index.mdx')
)
const ReferenceStoremethodsUnflag_info = page(
  () => import('pages/reference/store-methods/unflag.info/index.mdx')
)
const ReferenceStoremethodsUnflag_fixme = page(
  () => import('pages/reference/store-methods/unflag.fixme/index.mdx')
)
const ReferenceStoremethodsUnflag_error = page(
  () => import('pages/reference/store-methods/unflag.error/index.mdx')
)
const ReferenceStoremethodsStoremacroids = page(
  () => import('pages/reference/store-methods/storemacroids/index.mdx')
)
const ReferenceStoremethodsRemovemacronodes = page(
  () => import('pages/reference/store-methods/removemacronodes/index.mdx')
)
const ReferenceStoremethodsPack = page(() => import('pages/reference/store-methods/pack/index.mdx'))
const ReferenceStoremethodsLog_warn = page(
  () => import('pages/reference/store-methods/log.warn/index.mdx')
)
const ReferenceStoremethodsLog_info = page(
  () => import('pages/reference/store-methods/log.info/index.mdx')
)
const ReferenceStoremethodsLog_error = page(
  () => import('pages/reference/store-methods/log.error/index.mdx')
)
const ReferenceStoremethodsLog_debug = page(
  () => import('pages/reference/store-methods/log.debug/index.mdx')
)
const ReferenceStoremethodsGetmacroids = page(
  () => import('pages/reference/store-methods/getmacroids/index.mdx')
)
const ReferenceStoremethodsGeneratemacroids = page(
  () => import('pages/reference/store-methods/generatemacroids/index.mdx')
)
const ReferenceStoremethodsFlag_warn = page(
  () => import('pages/reference/store-methods/flag.warn/index.mdx')
)
const ReferenceStoremethodsFlag_tip = page(
  () => import('pages/reference/store-methods/flag.tip/index.mdx')
)
const ReferenceStoremethodsFlag_preset = page(
  () => import('pages/reference/store-methods/flag.preset/index.mdx')
)
const ReferenceStoremethodsFlag_note = page(
  () => import('pages/reference/store-methods/flag.note/index.mdx')
)
const ReferenceStoremethodsFlag_info = page(
  () => import('pages/reference/store-methods/flag.info/index.mdx')
)
const ReferenceStoremethodsFlag_fixme = page(
  () => import('pages/reference/store-methods/flag.fixme/index.mdx')
)
const ReferenceStoremethodsFlag_error = page(
  () => import('pages/reference/store-methods/flag.error/index.mdx')
)
const ReferenceStoremethodsCutlist_setgrain = page(
  () => import('pages/reference/store-methods/cutlist.setgrain/index.mdx')
)
const ReferenceStoremethodsCutlist_setcutonfold = page(
  () => import('pages/reference/store-methods/cutlist.setcutonfold/index.mdx')
)
const ReferenceStoremethodsCutlist_setcut = page(
  () => import('pages/reference/store-methods/cutlist.setcut/index.mdx')
)
const ReferenceStoremethodsCutlist_removegrain = page(
  () => import('pages/reference/store-methods/cutlist.removegrain/index.mdx')
)
const ReferenceStoremethodsCutlist_removecutonfold = page(
  () => import('pages/reference/store-methods/cutlist.removecutonfold/index.mdx')
)
const ReferenceStoremethodsCutlist_removecut = page(
  () => import('pages/reference/store-methods/cutlist.removecut/index.mdx')
)
const ReferenceStoremethodsCutlist_getgrainorigin = page(
  () => import('pages/reference/store-methods/cutlist.getgrainorigin/index.mdx')
)
const ReferenceStoremethodsCutlist_getcutfabrics = page(
  () => import('pages/reference/store-methods/cutlist.getcutfabrics/index.mdx')
)
const ReferenceStoremethodsCutlist_addcut = page(
  () => import('pages/reference/store-methods/cutlist.addcut/index.mdx')
)
const ReferenceSnippetsSnapstud = page(() => import('pages/reference/snippets/snap-stud/index.mdx'))
const ReferenceSnippetsSnapsocket = page(
  () => import('pages/reference/snippets/snap-socket/index.mdx')
)
const ReferenceSnippetsNotch = page(() => import('pages/reference/snippets/notch/index.mdx'))
const ReferenceSnippetsLogo = page(() => import('pages/reference/snippets/logo/index.mdx'))
const ReferenceSnippetsEyelet = page(() => import('pages/reference/snippets/eyelet/index.mdx'))
const ReferenceSnippetsButtonholestart = page(
  () => import('pages/reference/snippets/buttonhole-start/index.mdx')
)
const ReferenceSnippetsButtonholeend = page(
  () => import('pages/reference/snippets/buttonhole-end/index.mdx')
)
const ReferenceSnippetsButtonhole = page(
  () => import('pages/reference/snippets/buttonhole/index.mdx')
)
const ReferenceSnippetsButton = page(() => import('pages/reference/snippets/button/index.mdx'))
const ReferenceSnippetsBnotch = page(() => import('pages/reference/snippets/bnotch/index.mdx'))
const ReferenceSettingsUnits = page(() => import('pages/reference/settings/units/index.mdx'))
const ReferenceSettingsStackprefix = page(
  () => import('pages/reference/settings/stackprefix/index.mdx')
)
const ReferenceSettingsScale = page(() => import('pages/reference/settings/scale/index.mdx'))
const ReferenceSettingsSample = page(() => import('pages/reference/settings/sample/index.mdx'))
const ReferenceSettingsSa = page(() => import('pages/reference/settings/sa/index.mdx'))
const ReferenceSettingsPaperless = page(
  () => import('pages/reference/settings/paperless/index.mdx')
)
const ReferenceSettingsOptions = page(() => import('pages/reference/settings/options/index.mdx'))
const ReferenceSettingsOnly = page(() => import('pages/reference/settings/only/index.mdx'))
const ReferenceSettingsMeasurements = page(
  () => import('pages/reference/settings/measurements/index.mdx')
)
const ReferenceSettingsMargin = page(() => import('pages/reference/settings/margin/index.mdx'))
const ReferenceSettingsLocale = page(() => import('pages/reference/settings/locale/index.mdx'))
const ReferenceSettingsLayout = page(() => import('pages/reference/settings/layout/index.mdx'))
const ReferenceSettingsIdprefix = page(() => import('pages/reference/settings/idprefix/index.mdx'))
const ReferenceSettingsExpand = page(() => import('pages/reference/settings/expand/index.mdx'))
const ReferenceSettingsEmbed = page(() => import('pages/reference/settings/embed/index.mdx'))
const ReferenceSettingsComplete = page(() => import('pages/reference/settings/complete/index.mdx'))
const ReferenceSettingsAbsoluteoptions = page(
  () => import('pages/reference/settings/absoluteoptions/index.mdx')
)
const ReferencePluginsVersionfreesvg = page(
  () => import('pages/reference/plugins/versionfree-svg/index.mdx')
)
const ReferencePluginsTransform = page(() => import('pages/reference/plugins/transform/index.mdx'))
const ReferencePluginsTiming = page(() => import('pages/reference/plugins/timing/index.mdx'))
const ReferencePluginsTheme = page(() => import('pages/reference/plugins/theme/index.mdx'))
const ReferencePluginsSvgattr = page(() => import('pages/reference/plugins/svgattr/index.mdx'))
const ReferencePluginsSprinkle = page(() => import('pages/reference/plugins/sprinkle/index.mdx'))
const ReferencePluginsRound = page(() => import('pages/reference/plugins/round/index.mdx'))
const ReferencePluginsRingsector = page(
  () => import('pages/reference/plugins/ringsector/index.mdx')
)
const ReferencePluginsPathutils = page(() => import('pages/reference/plugins/path-utils/index.mdx'))
const ReferencePluginsMirror = page(() => import('pages/reference/plugins/mirror/index.mdx'))
const ReferencePluginsMeasurements = page(
  () => import('pages/reference/plugins/measurements/index.mdx')
)
const ReferencePluginsI18n = page(() => import('pages/reference/plugins/i18n/index.mdx'))
const ReferencePluginsGore = page(() => import('pages/reference/plugins/gore/index.mdx'))
const ReferencePluginsFlip = page(() => import('pages/reference/plugins/flip/index.mdx'))
const ReferencePluginsCore = page(() => import('pages/reference/plugins/core/index.mdx'))
const ReferencePluginsBust = page(() => import('pages/reference/plugins/bust/index.mdx'))
const ReferencePluginsBinpack = page(() => import('pages/reference/plugins/bin-pack/index.mdx'))
const ReferencePluginsAnnotations = page(
  () => import('pages/reference/plugins/annotations/index.mdx')
)
const ReferencePackagesUtils = page(() => import('pages/reference/packages/utils/index.mdx'))
const ReferencePackagesStudio = page(() => import('pages/reference/packages/studio/index.mdx'))
const ReferencePackagesSnapseries = page(
  () => import('pages/reference/packages/snapseries/index.mdx')
)
const ReferencePackagesReact = page(() => import('pages/reference/packages/react/index.mdx'))
const ReferencePackagesPrettierconfig = page(
  () => import('pages/reference/packages/prettier-config/index.mdx')
)
const ReferencePackagesModels = page(() => import('pages/reference/packages/models/index.mdx'))
const ReferencePackagesI18n = page(() => import('pages/reference/packages/i18n/index.mdx'))
const ReferencePackagesCore = page(() => import('pages/reference/packages/core/index.mdx'))
const ReferencePackagesConfig = page(() => import('pages/reference/packages/config/index.mdx'))
const ReferencePackagesCollection = page(
  () => import('pages/reference/packages/collection/index.mdx')
)
const ReferenceMacrosVd = page(() => import('pages/reference/macros/vd/index.mdx'))
const ReferenceMacrosTransform = page(() => import('pages/reference/macros/transform/index.mdx'))
const ReferenceMacrosTitle = page(() => import('pages/reference/macros/title/index.mdx'))
const ReferenceMacrosSprinkle = page(() => import('pages/reference/macros/sprinkle/index.mdx'))
const ReferenceMacrosSewtogether = page(
  () => import('pages/reference/macros/sewtogether/index.mdx')
)
const ReferenceMacrosScalebox = page(() => import('pages/reference/macros/scalebox/index.mdx'))
const ReferenceMacrosSa = page(() => import('pages/reference/macros/sa/index.mdx'))
const ReferenceMacrosRound = page(() => import('pages/reference/macros/round/index.mdx'))
const ReferenceMacrosRmvd = page(() => import('pages/reference/macros/rmvd/index.mdx'))
const ReferenceMacrosRmtitle = page(() => import('pages/reference/macros/rmtitle/index.mdx'))
const ReferenceMacrosRmsewtogether = page(
  () => import('pages/reference/macros/rmsewtogether/index.mdx')
)
const ReferenceMacrosRmscalebox = page(() => import('pages/reference/macros/rmscalebox/index.mdx'))
const ReferenceMacrosRmringsector = page(
  () => import('pages/reference/macros/rmringsector/index.mdx')
)
const ReferenceMacrosRmpleat = page(() => import('pages/reference/macros/rmpleat/index.mdx'))
const ReferenceMacrosRmpd = page(() => import('pages/reference/macros/rmpd/index.mdx'))
const ReferenceMacrosRmminiscale = page(
  () => import('pages/reference/macros/rmminiscale/index.mdx')
)
const ReferenceMacrosRmld = page(() => import('pages/reference/macros/rmld/index.mdx'))
const ReferenceMacrosRmhd = page(() => import('pages/reference/macros/rmhd/index.mdx'))
const ReferenceMacrosRmgrainline = page(
  () => import('pages/reference/macros/rmgrainline/index.mdx')
)
const ReferenceMacrosRmcutonfold = page(
  () => import('pages/reference/macros/rmcutonfold/index.mdx')
)
const ReferenceMacrosRmcrossbox = page(() => import('pages/reference/macros/rmcrossbox/index.mdx'))
const ReferenceMacrosRmbartackfractionalong = page(
  () => import('pages/reference/macros/rmbartackfractionalong/index.mdx')
)
const ReferenceMacrosRmbartackalong = page(
  () => import('pages/reference/macros/rmbartackalong/index.mdx')
)
const ReferenceMacrosRmbartack = page(() => import('pages/reference/macros/rmbartack/index.mdx'))
const ReferenceMacrosRmbannerbox = page(
  () => import('pages/reference/macros/rmbannerbox/index.mdx')
)
const ReferenceMacrosRmbanner = page(() => import('pages/reference/macros/rmbanner/index.mdx'))
const ReferenceMacrosRmavd = page(() => import('pages/reference/macros/rmavd/index.mdx'))
const ReferenceMacrosRmapd = page(() => import('pages/reference/macros/rmapd/index.mdx'))
const ReferenceMacrosRmald = page(() => import('pages/reference/macros/rmald/index.mdx'))
const ReferenceMacrosRmahd = page(() => import('pages/reference/macros/rmahd/index.mdx'))
const ReferenceMacrosRmad = page(() => import('pages/reference/macros/rmad/index.mdx'))
const ReferenceMacrosRingsector = page(() => import('pages/reference/macros/ringsector/index.mdx'))
const ReferenceMacrosPleat = page(() => import('pages/reference/macros/pleat/index.mdx'))
const ReferenceMacrosPd = page(() => import('pages/reference/macros/pd/index.mdx'))
const ReferenceMacrosOffset = page(() => import('pages/reference/macros/offset/index.mdx'))
const ReferenceMacrosMirror = page(() => import('pages/reference/macros/mirror/index.mdx'))
const ReferenceMacrosMiniscale = page(() => import('pages/reference/macros/miniscale/index.mdx'))
const ReferenceMacrosLd = page(() => import('pages/reference/macros/ld/index.mdx'))
const ReferenceMacrosJoin = page(() => import('pages/reference/macros/join/index.mdx'))
const ReferenceMacrosHem = page(() => import('pages/reference/macros/hem/index.mdx'))
const ReferenceMacrosHd = page(() => import('pages/reference/macros/hd/index.mdx'))
const ReferenceMacrosGrainline = page(() => import('pages/reference/macros/grainline/index.mdx'))
const ReferenceMacrosGore = page(() => import('pages/reference/macros/gore/index.mdx'))
const ReferenceMacrosFlip = page(() => import('pages/reference/macros/flip/index.mdx'))
const ReferenceMacrosCutonfold = page(() => import('pages/reference/macros/cutonfold/index.mdx'))
const ReferenceMacrosCrossbox = page(() => import('pages/reference/macros/crossbox/index.mdx'))
const ReferenceMacrosBartackfractionalong = page(
  () => import('pages/reference/macros/bartackfractionalong/index.mdx')
)
const ReferenceMacrosBartackalong = page(
  () => import('pages/reference/macros/bartackalong/index.mdx')
)
const ReferenceMacrosBartack = page(() => import('pages/reference/macros/bartack/index.mdx'))
const ReferenceMacrosBannerbox = page(() => import('pages/reference/macros/bannerbox/index.mdx'))
const ReferenceMacrosBanner = page(() => import('pages/reference/macros/banner/index.mdx'))
const ReferenceHooksPresetdraft = page(() => import('pages/reference/hooks/presetdraft/index.mdx'))
const ReferenceHooksPresample = page(() => import('pages/reference/hooks/presample/index.mdx'))
const ReferenceHooksPrerender = page(() => import('pages/reference/hooks/prerender/index.mdx'))
const ReferenceHooksPrepartdraft = page(
  () => import('pages/reference/hooks/prepartdraft/index.mdx')
)
const ReferenceHooksPrelayout = page(() => import('pages/reference/hooks/prelayout/index.mdx'))
const ReferenceHooksPreinit = page(() => import('pages/reference/hooks/preinit/index.mdx'))
const ReferenceHooksPredraft = page(() => import('pages/reference/hooks/predraft/index.mdx'))
const ReferenceHooksPostsetdraft = page(
  () => import('pages/reference/hooks/postsetdraft/index.mdx')
)
const ReferenceHooksPostsample = page(() => import('pages/reference/hooks/postsample/index.mdx'))
const ReferenceHooksPostrender = page(() => import('pages/reference/hooks/postrender/index.mdx'))
const ReferenceHooksPostpartdraft = page(
  () => import('pages/reference/hooks/postpartdraft/index.mdx')
)
const ReferenceHooksPostlayout = page(() => import('pages/reference/hooks/postlayout/index.mdx'))
const ReferenceHooksPostinit = page(() => import('pages/reference/hooks/postinit/index.mdx'))
const ReferenceHooksPostdraft = page(() => import('pages/reference/hooks/postdraft/index.mdx'))
const ReferenceHooksInserttext = page(() => import('pages/reference/hooks/inserttext/index.mdx'))
const ReferenceApiSvg = page(() => import('pages/reference/api/svg/index.mdx'))
const ReferenceApiStore = page(() => import('pages/reference/api/store/index.mdx'))
const ReferenceApiUtils = page(() => import('pages/reference/api/utils/index.mdx'))
const ReferenceApiStack = page(() => import('pages/reference/api/stack/index.mdx'))
const ReferenceApiSnippet = page(() => import('pages/reference/api/snippet/index.mdx'))
const ReferenceApiPoint = page(() => import('pages/reference/api/point/index.mdx'))
const ReferenceApiPattern = page(() => import('pages/reference/api/pattern/index.mdx'))
const ReferenceApiPart = page(() => import('pages/reference/api/part/index.mdx'))
const ReferenceApiPath = page(() => import('pages/reference/api/path/index.mdx'))
const ReferenceApiDesign = page(() => import('pages/reference/api/design/index.mdx'))
const ReferenceApiAttributes = page(() => import('pages/reference/api/attributes/index.mdx'))
const ReferenceApiDefs = page(() => import('pages/reference/api/defs/index.mdx'))
const GuidesFaqIscopyingok = page(() => import('pages/guides/faq/is-copying-ok/index.mdx'))
const GuidesDesignsStore = page(() => import('pages/guides/designs/store/index.mdx'))
const GuidesDesignsStacks = page(() => import('pages/guides/designs/stacks/index.mdx'))
const GuidesDesignsSnippets = page(() => import('pages/guides/designs/snippets/index.mdx'))
const GuidesDesignsSets = page(() => import('pages/guides/designs/sets/index.mdx'))
const GuidesDesignsPoints = page(() => import('pages/guides/designs/points/index.mdx'))
const GuidesDesignsPattern = page(() => import('pages/guides/designs/pattern/index.mdx'))
const GuidesDesignsPaths = page(() => import('pages/guides/designs/paths/index.mdx'))
const GuidesDesignsParts = page(() => import('pages/guides/designs/parts/index.mdx'))
const HowtosGitSaveoften = page(() => import('pages/howtos/git/save-often/index.mdx'))
const HowtosGitEditingcontentongithub = page(
  () => import('pages/howtos/git/editing-content-on-github/index.mdx')
)
const HowtosGitAmmend = page(() => import('pages/howtos/git/ammend/index.mdx'))
const HowtosEnvironmentsNodejs = page(() => import('pages/howtos/environments/nodejs/index.mdx'))
const HowtosEnvironmentsBrowser = page(() => import('pages/howtos/environments/browser/index.mdx'))
const HowtosEditorsShowcase = page(() => import('pages/howtos/editors/showcase/index.mdx'))
const HowtosEditorsFrontmatter = page(() => import('pages/howtos/editors/frontmatter/index.mdx'))
const HowtosEditorsBlogpost = page(() => import('pages/howtos/editors/blogpost/index.mdx'))
const HowtosDesignTrace = page(() => import('pages/howtos/design/trace/index.mdx'))
const HowtosDesignSprinklesnippets = page(
  () => import('pages/howtos/design/sprinkle-snippets/index.mdx')
)
const HowtosDesignSlashspread = page(() => import('pages/howtos/design/slash-spread/index.mdx'))
const HowtosDesignSeamallowance = page(() => import('pages/howtos/design/seam-allowance/index.mdx'))
const HowtosDesignFitsleeve = page(() => import('pages/howtos/design/fit-sleeve/index.mdx'))
const HowtosDesignCutlist = page(() => import('pages/howtos/design/cutlist/index.mdx'))
const HowtosCodeTextwhitespace = page(() => import('pages/howtos/code/text-whitespace/index.mdx'))
const HowtosCodeStoringpathlength = page(
  () => import('pages/howtos/code/storing-path-length/index.mdx')
)
const HowtosCodeStore = page(() => import('pages/howtos/code/store/index.mdx'))
const HowtosCodeShareddimensions = page(
  () => import('pages/howtos/code/shared-dimensions/index.mdx')
)
const HowtosCodeMacros = page(() => import('pages/howtos/code/macros/index.mdx'))
const HowtosCodeHidepathsshowtext = page(
  () => import('pages/howtos/code/hide-paths-show-text/index.mdx')
)
const HowtosCodeHidepaths = page(() => import('pages/howtos/code/hide-paths/index.mdx'))
const HowtosCodeFrom = page(() => import('pages/howtos/code/from/index.mdx'))
const HowtosCodeDrawingcircles = page(() => import('pages/howtos/code/drawing-circles/index.mdx'))
const HowtosCodeCreatesnippet = page(() => import('pages/howtos/code/create-snippet/index.mdx'))
const HowtosCodeCreatenewdesign = page(
  () => import('pages/howtos/code/create-new-design/index.mdx')
)
const HowtosCodeAttributes = page(() => import('pages/howtos/code/attributes/index.mdx'))
const HowtosCodeAfter = page(() => import('pages/howtos/code/after/index.mdx'))
const HowtosCodeAddingtext = page(() => import('pages/howtos/code/adding-text/index.mdx'))
const HowtosCodeAddingsnippets = page(() => import('pages/howtos/code/adding-snippets/index.mdx'))
const HowtosCodeAddingpoints = page(() => import('pages/howtos/code/adding-points/index.mdx'))
const HowtosCodeAddingpaths = page(() => import('pages/howtos/code/adding-paths/index.mdx'))
const HowtosCodeAddingparts = page(() => import('pages/howtos/code/adding-parts/index.mdx'))
const HowtosCodeAccessingoptions = page(
  () => import('pages/howtos/code/accessing-options/index.mdx')
)
const HowtosCodeAccessingmeasurements = page(
  () => import('pages/howtos/code/accessing-measurements/index.mdx')
)
const TutorialsPatterndesignPart3Tests = page(
  () => import('pages/tutorials/pattern-design/part3/tests/index.mdx')
)
const TutorialsPatterndesignPart3Sa = page(
  () => import('pages/tutorials/pattern-design/part3/sa/index.mdx')
)
const TutorialsPatterndesignPart3Paperless = page(
  () => import('pages/tutorials/pattern-design/part3/paperless/index.mdx')
)
const TutorialsPatterndesignPart3Menu = page(
  () => import('pages/tutorials/pattern-design/part3/menu/index.mdx')
)
const TutorialsPatterndesignPart3Flag = page(
  () => import('pages/tutorials/pattern-design/part3/flag/index.mdx')
)
const TutorialsPatterndesignPart3I18n = page(
  () => import('pages/tutorials/pattern-design/part3/i18n/index.mdx')
)
const TutorialsPatterndesignPart3Expand = page(
  () => import('pages/tutorials/pattern-design/part3/expand/index.mdx')
)
const TutorialsPatterndesignPart3Conclusion = page(
  () => import('pages/tutorials/pattern-design/part3/conclusion/index.mdx')
)
const TutorialsPatterndesignPart3Complete = page(
  () => import('pages/tutorials/pattern-design/part3/complete/index.mdx')
)
const TutorialsPatterndesignPart3Annotations = page(
  () => import('pages/tutorials/pattern-design/part3/annotations/index.mdx')
)
const TutorialsPatterndesignPart2Shapingthestraps = page(
  () => import('pages/tutorials/pattern-design/part2/shaping-the-straps/index.mdx')
)
const TutorialsPatterndesignPart2Roundingthecorners = page(
  () => import('pages/tutorials/pattern-design/part2/rounding-the-corners/index.mdx')
)
const TutorialsPatterndesignPart2Ourfirstpart = page(
  () => import('pages/tutorials/pattern-design/part2/our-first-part/index.mdx')
)
const TutorialsPatterndesignPart2Ourfirstdesign = page(
  () => import('pages/tutorials/pattern-design/part2/our-first-design/index.mdx')
)
const TutorialsPatterndesignPart2Fittingtheneckopening = page(
  () => import('pages/tutorials/pattern-design/part2/fitting-the-neck-opening/index.mdx')
)
const TutorialsPatterndesignPart2Drawingthestraps = page(
  () => import('pages/tutorials/pattern-design/part2/drawing-the-straps/index.mdx')
)
const TutorialsPatterndesignPart2Drawingthebiboutline = page(
  () => import('pages/tutorials/pattern-design/part2/drawing-the-bib-outline/index.mdx')
)
const TutorialsPatterndesignPart2Draftmethod = page(
  () => import('pages/tutorials/pattern-design/part2/draft-method/index.mdx')
)
const TutorialsPatterndesignPart2Creatingtheclosure = page(
  () => import('pages/tutorials/pattern-design/part2/creating-the-closure/index.mdx')
)
const TutorialsPatterndesignPart2Constructingtheneckopening = page(
  () => import('pages/tutorials/pattern-design/part2/constructing-the-neck-opening/index.mdx')
)
const TutorialsPatterndesignPart2Conclusion = page(
  () => import('pages/tutorials/pattern-design/part2/conclusion/index.mdx')
)
const TutorialsPatterndesignPart2Completingtheneckopening = page(
  () => import('pages/tutorials/pattern-design/part2/completing-the-neck-opening/index.mdx')
)
const TutorialsPatterndesignPart2Avoidingoverlap = page(
  () => import('pages/tutorials/pattern-design/part2/avoiding-overlap/index.mdx')
)
const TutorialsPatterndesignPart2Addingoptions = page(
  () => import('pages/tutorials/pattern-design/part2/adding-options/index.mdx')
)
const TutorialsPatterndesignPart2Addingmeasurements = page(
  () => import('pages/tutorials/pattern-design/part2/adding-measurements/index.mdx')
)
const TutorialsPatterndesignPart1Structure = page(
  () => import('pages/tutorials/pattern-design/part1/structure/index.mdx')
)
const TutorialsPatterndesignPart1Sde = page(
  () => import('pages/tutorials/pattern-design/part1/sde/index.mdx')
)
const TutorialsPatterndesignPart1Nodejs = page(
  () => import('pages/tutorials/pattern-design/part1/nodejs/index.mdx')
)
const TutorialsPatterndesignPart1Newdesign = page(
  () => import('pages/tutorials/pattern-design/part1/new-design/index.mdx')
)
const ReferencePackagesReactHooks = page(
  () => import('pages/reference/packages/react/hooks/index.mdx')
)
const ReferencePackagesReactContext = page(
  () => import('pages/reference/packages/react/context/index.mdx')
)
const ReferencePackagesReactComponents = page(
  () => import('pages/reference/packages/react/components/index.mdx')
)
const ReferenceApiSvgStyle = page(() => import('pages/reference/api/svg/style/index.mdx'))
const ReferenceApiSvgPattern = page(() => import('pages/reference/api/svg/pattern/index.mdx'))
const ReferenceApiSvgLayout = page(() => import('pages/reference/api/svg/layout/index.mdx'))
const ReferenceApiSvgRender = page(() => import('pages/reference/api/svg/render/index.mdx'))
const ReferenceApiSvgDefs = page(() => import('pages/reference/api/svg/defs/index.mdx'))
const ReferenceApiSvgAttributes = page(() => import('pages/reference/api/svg/attributes/index.mdx'))
const ReferenceApiSvgAsrenderprops = page(
  () => import('pages/reference/api/svg/asrenderprops/index.mdx')
)
const ReferenceApiStoreUnset = page(() => import('pages/reference/api/store/unset/index.mdx'))
const ReferenceApiStoreSetifunset = page(
  () => import('pages/reference/api/store/setifunset/index.mdx')
)
const ReferenceApiStoreSet = page(() => import('pages/reference/api/store/set/index.mdx'))
const ReferenceApiStorePush = page(() => import('pages/reference/api/store/push/index.mdx'))
const ReferenceApiStoreLogs = page(() => import('pages/reference/api/store/logs/index.mdx'))
const ReferenceApiStoreGet = page(() => import('pages/reference/api/store/get/index.mdx'))
const ReferenceApiStoreExtend = page(() => import('pages/reference/api/store/extend/index.mdx'))
const ReferenceApiUtilsUnits = page(() => import('pages/reference/api/utils/units/index.mdx'))
const ReferenceApiUtilsSplitcurve = page(
  () => import('pages/reference/api/utils/splitcurve/index.mdx')
)
const ReferenceApiUtilsStretchtoscale = page(
  () => import('pages/reference/api/utils/stretchtoscale/index.mdx')
)
const ReferenceApiUtilsRound = page(() => import('pages/reference/api/utils/round/index.mdx'))
const ReferenceApiUtilsProjectpointontoline = page(
  () => import('pages/reference/api/utils/projectpointontoline/index.mdx')
)
const ReferenceApiUtilsRad2deg = page(() => import('pages/reference/api/utils/rad2deg/index.mdx'))
const ReferenceApiUtilsProjectpointontocurve = page(
  () => import('pages/reference/api/utils/projectpointontocurve/index.mdx')
)
const ReferenceApiUtilsPointonline = page(
  () => import('pages/reference/api/utils/pointonline/index.mdx')
)
const ReferenceApiUtilsPointoncurve = page(
  () => import('pages/reference/api/utils/pointoncurve/index.mdx')
)
const ReferenceApiUtilsPointonbeam = page(
  () => import('pages/reference/api/utils/pointonbeam/index.mdx')
)
const ReferenceApiUtilsPctbasedonsa = page(
  () => import('pages/reference/api/utils/pctbasedonsa/index.mdx')
)
const ReferenceApiUtilsPctbasedon = page(
  () => import('pages/reference/api/utils/pctbasedon/index.mdx')
)
const ReferenceApiUtilsMergeoptions = page(
  () => import('pages/reference/api/utils/mergeoptions/index.mdx')
)
const ReferenceApiUtilsMergei18n = page(
  () => import('pages/reference/api/utils/mergei18n/index.mdx')
)
const ReferenceApiUtilsLinesintersect = page(
  () => import('pages/reference/api/utils/linesintersect/index.mdx')
)
const ReferenceApiUtilsLineintersectscurve = page(
  () => import('pages/reference/api/utils/lineintersectscurve/index.mdx')
)
const ReferenceApiUtilsLineintersectscircle = page(
  () => import('pages/reference/api/utils/lineintersectscircle/index.mdx')
)
const ReferenceApiUtilsHidepresets = page(
  () => import('pages/reference/api/utils/hidepresets/index.mdx')
)
const ReferenceApiUtilsGoldenratio = page(
  () => import('pages/reference/api/utils/goldenratio/index.mdx')
)
const ReferenceApiUtilsGettransformedbounds = page(
  () => import('pages/reference/api/utils/gettransformedbounds/index.mdx')
)
const ReferenceApiUtilsGeneratestacktransform = page(
  () => import('pages/reference/api/utils/generatestacktransform/index.mdx')
)
const ReferenceApiUtilsDeg2rad = page(() => import('pages/reference/api/utils/deg2rad/index.mdx'))
const ReferenceApiUtilsCurvesintersect = page(
  () => import('pages/reference/api/utils/curvesintersect/index.mdx')
)
const ReferenceApiUtilsCurveparameterfrompoint = page(
  () => import('pages/reference/api/utils/curveparameterfrompoint/index.mdx')
)
const ReferenceApiUtilsCurveintersectsy = page(
  () => import('pages/reference/api/utils/curveintersectsy/index.mdx')
)
const ReferenceApiUtilsCurveintersectsx = page(
  () => import('pages/reference/api/utils/curveintersectsx/index.mdx')
)
const ReferenceApiUtilsCombinetransforms = page(
  () => import('pages/reference/api/utils/combinetransforms/index.mdx')
)
const ReferenceApiUtilsCurveedge = page(
  () => import('pages/reference/api/utils/curveedge/index.mdx')
)
const ReferenceApiUtilsCirclesintersect = page(
  () => import('pages/reference/api/utils/circlesintersect/index.mdx')
)
const ReferenceApiUtilsCbqc = page(() => import('pages/reference/api/utils/cbqc/index.mdx'))
const ReferenceApiUtilsCapitalize = page(
  () => import('pages/reference/api/utils/capitalize/index.mdx')
)
const ReferenceApiUtilsBeamsintersect = page(
  () => import('pages/reference/api/utils/beamsintersect/index.mdx')
)
const ReferenceApiUtilsBeamintersectsy = page(
  () => import('pages/reference/api/utils/beamintersectsy/index.mdx')
)
const ReferenceApiUtilsBeamintersectsx = page(
  () => import('pages/reference/api/utils/beamintersectsx/index.mdx')
)
const ReferenceApiUtilsBeamintersectsline = page(
  () => import('pages/reference/api/utils/beamintersectsline/index.mdx')
)
const ReferenceApiUtilsBeamintersectscurve = page(
  () => import('pages/reference/api/utils/beamintersectscurve/index.mdx')
)
const ReferenceApiUtilsBeamintersectscircle = page(
  () => import('pages/reference/api/utils/beamintersectscircle/index.mdx')
)
const ReferenceApiUtilsApplytransformtopoint = page(
  () => import('pages/reference/api/utils/applytransformtopoint/index.mdx')
)
const ReferenceApiStackHome = page(() => import('pages/reference/api/stack/home/index.mdx'))
const ReferenceApiStackGetpartnames = page(
  () => import('pages/reference/api/stack/getpartnames/index.mdx')
)
const ReferenceApiStackGetanchor = page(
  () => import('pages/reference/api/stack/getanchor/index.mdx')
)
const ReferenceApiStackGeneratetransform = page(
  () => import('pages/reference/api/stack/generatetransform/index.mdx')
)
const ReferenceApiStackGetpartlist = page(
  () => import('pages/reference/api/stack/getpartlist/index.mdx')
)
const ReferenceApiStackAttr = page(() => import('pages/reference/api/stack/attr/index.mdx'))
const ReferenceApiStackAsrenderprops = page(
  () => import('pages/reference/api/stack/asrenderprops/index.mdx')
)
const ReferenceApiStackAddpart = page(() => import('pages/reference/api/stack/addpart/index.mdx'))
const ReferenceApiSnippetScale = page(() => import('pages/reference/api/snippet/scale/index.mdx'))
const ReferenceApiSnippetRotate = page(() => import('pages/reference/api/snippet/rotate/index.mdx'))
const ReferenceApiSnippetClone = page(() => import('pages/reference/api/snippet/clone/index.mdx'))
const ReferenceApiSnippetAttr = page(() => import('pages/reference/api/snippet/attr/index.mdx'))
const ReferenceApiSnippetAsrenderprops = page(
  () => import('pages/reference/api/snippet/asrenderprops/index.mdx')
)
const ReferenceApiPointSlope = page(() => import('pages/reference/api/point/slope/index.mdx'))
const ReferenceApiPointSitsroughlyon = page(
  () => import('pages/reference/api/point/sitsroughlyon/index.mdx')
)
const ReferenceApiPointTranslate = page(
  () => import('pages/reference/api/point/translate/index.mdx')
)
const ReferenceApiPointSitson = page(() => import('pages/reference/api/point/sitson/index.mdx'))
const ReferenceApiPointShifttowards = page(
  () => import('pages/reference/api/point/shifttowards/index.mdx')
)
const ReferenceApiPointShiftoutwards = page(
  () => import('pages/reference/api/point/shiftoutwards/index.mdx')
)
const ReferenceApiPointShiftfractiontowards = page(
  () => import('pages/reference/api/point/shiftfractiontowards/index.mdx')
)
const ReferenceApiPointShift = page(() => import('pages/reference/api/point/shift/index.mdx'))
const ReferenceApiPointSettext = page(() => import('pages/reference/api/point/settext/index.mdx'))
const ReferenceApiPointSetcircle = page(
  () => import('pages/reference/api/point/setcircle/index.mdx')
)
const ReferenceApiPointRotate = page(() => import('pages/reference/api/point/rotate/index.mdx'))
const ReferenceApiPointFlipy = page(() => import('pages/reference/api/point/flipy/index.mdx'))
const ReferenceApiPointFlipx = page(() => import('pages/reference/api/point/flipx/index.mdx'))
const ReferenceApiPointDx = page(() => import('pages/reference/api/point/dx/index.mdx'))
const ReferenceApiPointDy = page(() => import('pages/reference/api/point/dy/index.mdx'))
const ReferenceApiPointDist = page(() => import('pages/reference/api/point/dist/index.mdx'))
const ReferenceApiPointCopy = page(() => import('pages/reference/api/point/copy/index.mdx'))
const ReferenceApiPointClone = page(() => import('pages/reference/api/point/clone/index.mdx'))
const ReferenceApiPointAttr = page(() => import('pages/reference/api/point/attr/index.mdx'))
const ReferenceApiPointAsrenderprops = page(
  () => import('pages/reference/api/point/asrenderprops/index.mdx')
)
const ReferenceApiPointAngle = page(() => import('pages/reference/api/point/angle/index.mdx'))
const ReferenceApiPointAddtext = page(() => import('pages/reference/api/point/addtext/index.mdx'))
const ReferenceApiPointAddcircle = page(
  () => import('pages/reference/api/point/addcircle/index.mdx')
)
const ReferenceApiPatternUse = page(() => import('pages/reference/api/pattern/use/index.mdx'))
const ReferenceApiPatternSampleoption = page(
  () => import('pages/reference/api/pattern/sampleoption/index.mdx')
)
const ReferenceApiPatternSamplemeasurement = page(
  () => import('pages/reference/api/pattern/samplemeasurement/index.mdx')
)
const ReferenceApiPatternSample = page(() => import('pages/reference/api/pattern/sample/index.mdx'))
const ReferenceApiPatternSamplemodels = page(
  () => import('pages/reference/api/pattern/samplemodels/index.mdx')
)
const ReferenceApiPatternRender = page(() => import('pages/reference/api/pattern/render/index.mdx'))
const ReferenceApiPatternOn = page(() => import('pages/reference/api/pattern/on/index.mdx'))
const ReferenceApiPatternGetrenderprops = page(
  () => import('pages/reference/api/pattern/getrenderprops/index.mdx')
)
const ReferenceApiPatternGetlogs = page(
  () => import('pages/reference/api/pattern/getlogs/index.mdx')
)
const ReferenceApiPatternGetconfig = page(
  () => import('pages/reference/api/pattern/getconfig/index.mdx')
)
const ReferenceApiPatternDraftpartforset = page(
  () => import('pages/reference/api/pattern/draftpartforset/index.mdx')
)
const ReferenceApiPatternDraft = page(() => import('pages/reference/api/pattern/draft/index.mdx'))
const ReferenceApiPatternAddpart = page(
  () => import('pages/reference/api/pattern/addpart/index.mdx')
)
const ReferenceApiPartUnits = page(() => import('pages/reference/api/part/units/index.mdx'))
const ReferenceApiPartUnhide = page(() => import('pages/reference/api/part/unhide/index.mdx'))
const ReferenceApiPartShorthand = page(() => import('pages/reference/api/part/shorthand/index.mdx'))
const ReferenceApiPartHide = page(() => import('pages/reference/api/part/hide/index.mdx'))
const ReferenceApiPartSethidden = page(() => import('pages/reference/api/part/sethidden/index.mdx'))
const ReferenceApiPartGetid = page(() => import('pages/reference/api/part/getid/index.mdx'))
const ReferenceApiPartDraft = page(() => import('pages/reference/api/part/draft/index.mdx'))
const ReferenceApiPartConfig = page(() => import('pages/reference/api/part/config/index.mdx'))
const ReferenceApiPartAttr = page(() => import('pages/reference/api/part/attr/index.mdx'))
const ReferenceApiPartAsrenderprops = page(
  () => import('pages/reference/api/part/asrenderprops/index.mdx')
)
const ReferenceApiPathUnhide = page(() => import('pages/reference/api/path/unhide/index.mdx'))
const ReferenceApiPathUcurve = page(() => import('pages/reference/api/path/ucurve/index.mdx'))
const ReferenceApiPathTrim = page(() => import('pages/reference/api/path/trim/index.mdx'))
const ReferenceApiPathTranslate = page(() => import('pages/reference/api/path/translate/index.mdx'))
const ReferenceApiPathStart = page(() => import('pages/reference/api/path/start/index.mdx'))
const ReferenceApiPathSplit = page(() => import('pages/reference/api/path/split/index.mdx'))
const ReferenceApiPathSmurve_ = page(() => import('pages/reference/api/path/smurve_/index.mdx'))
const ReferenceApiPathSmurve = page(() => import('pages/reference/api/path/smurve/index.mdx'))
const ReferenceApiPathShiftfractionalong = page(
  () => import('pages/reference/api/path/shiftfractionalong/index.mdx')
)
const ReferenceApiPathShiftalong = page(
  () => import('pages/reference/api/path/shiftalong/index.mdx')
)
const ReferenceApiPathSettext = page(() => import('pages/reference/api/path/settext/index.mdx'))
const ReferenceApiPathSethidden = page(() => import('pages/reference/api/path/sethidden/index.mdx'))
const ReferenceApiPathSetclass = page(() => import('pages/reference/api/path/setclass/index.mdx'))
const ReferenceApiPathRoughlength = page(
  () => import('pages/reference/api/path/roughlength/index.mdx')
)
const ReferenceApiPathRotate = page(() => import('pages/reference/api/path/rotate/index.mdx'))
const ReferenceApiPathReverse = page(() => import('pages/reference/api/path/reverse/index.mdx'))
const ReferenceApiPathProjectpoint = page(
  () => import('pages/reference/api/path/projectpoint/index.mdx')
)
const ReferenceApiPathOffset = page(() => import('pages/reference/api/path/offset/index.mdx'))
const ReferenceApiPathNoop = page(() => import('pages/reference/api/path/noop/index.mdx'))
const ReferenceApiPathMove = page(() => import('pages/reference/api/path/move/index.mdx'))
const ReferenceApiPathMeasurealong = page(
  () => import('pages/reference/api/path/measurealong/index.mdx')
)
const ReferenceApiPathLine = page(() => import('pages/reference/api/path/line/index.mdx'))
const ReferenceApiPathJoin = page(() => import('pages/reference/api/path/join/index.mdx'))
const ReferenceApiPathLength = page(() => import('pages/reference/api/path/length/index.mdx'))
const ReferenceApiPathIntersectsy = page(
  () => import('pages/reference/api/path/intersectsy/index.mdx')
)
const ReferenceApiPathIntersectsx = page(
  () => import('pages/reference/api/path/intersectsx/index.mdx')
)
const ReferenceApiPathIntersectsbeam = page(
  () => import('pages/reference/api/path/intersectsbeam/index.mdx')
)
const ReferenceApiPathIntersects = page(
  () => import('pages/reference/api/path/intersects/index.mdx')
)
const ReferenceApiPathInsop = page(() => import('pages/reference/api/path/insop/index.mdx'))
const ReferenceApiPathHide = page(() => import('pages/reference/api/path/hide/index.mdx'))
const ReferenceApiPathEnd = page(() => import('pages/reference/api/path/end/index.mdx'))
const ReferenceApiPathEdge = page(() => import('pages/reference/api/path/edge/index.mdx'))
const ReferenceApiPathDivide = page(() => import('pages/reference/api/path/divide/index.mdx'))
const ReferenceApiPathCurve_ = page(() => import('pages/reference/api/path/curve_/index.mdx'))
const ReferenceApiPathCurve = page(() => import('pages/reference/api/path/curve/index.mdx'))
const ReferenceApiPathCombine = page(() => import('pages/reference/api/path/combine/index.mdx'))
const ReferenceApiPathClose = page(() => import('pages/reference/api/path/close/index.mdx'))
const ReferenceApiPathClone = page(() => import('pages/reference/api/path/clone/index.mdx'))
const ReferenceApiPathClean = page(() => import('pages/reference/api/path/clean/index.mdx'))
const ReferenceApiPathCirclesegment = page(
  () => import('pages/reference/api/path/circlesegment/index.mdx')
)
const ReferenceApiPathAttr = page(() => import('pages/reference/api/path/attr/index.mdx'))
const ReferenceApiPathAsrenderprops = page(
  () => import('pages/reference/api/path/asrenderprops/index.mdx')
)
const ReferenceApiPathBbox = page(() => import('pages/reference/api/path/bbox/index.mdx'))
const ReferenceApiPathAspathstring = page(
  () => import('pages/reference/api/path/aspathstring/index.mdx')
)
const ReferenceApiPathAngleat = page(() => import('pages/reference/api/path/angleat/index.mdx'))
const ReferenceApiPathAddtext = page(() => import('pages/reference/api/path/addtext/index.mdx'))
const ReferenceApiPathAddclass = page(() => import('pages/reference/api/path/addclass/index.mdx'))
const ReferenceApiAttributesSetifunset = page(
  () => import('pages/reference/api/attributes/setifunset/index.mdx')
)
const ReferenceApiAttributesSet = page(() => import('pages/reference/api/attributes/set/index.mdx'))
const ReferenceApiAttributesRenderifprefixis = page(
  () => import('pages/reference/api/attributes/renderifprefixis/index.mdx')
)
const ReferenceApiAttributesRenderascss = page(
  () => import('pages/reference/api/attributes/renderascss/index.mdx')
)
const ReferenceApiAttributesRender = page(
  () => import('pages/reference/api/attributes/render/index.mdx')
)
const ReferenceApiAttributesRemove = page(
  () => import('pages/reference/api/attributes/remove/index.mdx')
)
const ReferenceApiAttributesGetasarray = page(
  () => import('pages/reference/api/attributes/getasarray/index.mdx')
)
const ReferenceApiAttributesGet = page(() => import('pages/reference/api/attributes/get/index.mdx'))
const ReferenceApiAttributesAsrenderprops = page(
  () => import('pages/reference/api/attributes/asrenderprops/index.mdx')
)
const ReferenceApiAttributesAspropsifprefixis = page(
  () => import('pages/reference/api/attributes/aspropsifprefixis/index.mdx')
)
const ReferenceApiAttributesClone = page(
  () => import('pages/reference/api/attributes/clone/index.mdx')
)
const ReferenceApiAttributesAdd = page(() => import('pages/reference/api/attributes/add/index.mdx'))
const ReferenceApiDefsSetifunset = page(
  () => import('pages/reference/api/defs/setifunset/index.mdx')
)
const ReferenceApiDefsSet = page(() => import('pages/reference/api/defs/set/index.mdx'))
const ReferenceApiDefsRender = page(() => import('pages/reference/api/defs/render/index.mdx'))
const ReferenceApiDefsRemove = page(() => import('pages/reference/api/defs/remove/index.mdx'))
const ReferenceApiDefsGet = page(() => import('pages/reference/api/defs/get/index.mdx'))
const ReferenceApiDefsClone = page(() => import('pages/reference/api/defs/clone/index.mdx'))
const ReferenceApiDefsAsrenderprops = page(
  () => import('pages/reference/api/defs/asrenderprops/index.mdx')
)
const HowtosEditorsFrontmatterStructure = page(
  () => import('pages/howtos/editors/frontmatter/structure/index.mdx')
)
const HowtosEditorsFrontmatterLists = page(
  () => import('pages/howtos/editors/frontmatter/lists/index.mdx')
)
const HowtosEditorsFrontmatterMultiline = page(
  () => import('pages/howtos/editors/frontmatter/multi-line/index.mdx')
)
const HowtosEditorsFrontmatterAbout = page(
  () => import('pages/howtos/editors/frontmatter/about/index.mdx')
)
const ReferencePackagesReactHooksUsedesigntranslation = page(
  () => import('pages/reference/packages/react/hooks/usedesigntranslation/index.mdx')
)
const ReferencePackagesReactHooksUsestateobject = page(
  () => import('pages/reference/packages/react/hooks/usestateobject/index.mdx')
)
const ReferencePackagesReactHooksUsefilter = page(
  () => import('pages/reference/packages/react/hooks/usefilter/index.mdx')
)
const ReferencePackagesReactHooksUseselection = page(
  () => import('pages/reference/packages/react/hooks/useselection/index.mdx')
)
const ReferencePackagesReactHooksUsedesign = page(
  () => import('pages/reference/packages/react/hooks/usedesign/index.mdx')
)
const ReferencePackagesReactHooksUsebackend = page(
  () => import('pages/reference/packages/react/hooks/usebackend/index.mdx')
)
const ReferencePackagesReactHooksUsecontrol = page(
  () => import('pages/reference/packages/react/hooks/usecontrol/index.mdx')
)
const ReferencePackagesReactHooksUseaccount = page(
  () => import('pages/reference/packages/react/hooks/useaccount/index.mdx')
)
const ReferencePackagesReactContextModal = page(
  () => import('pages/reference/packages/react/context/modal/index.mdx')
)
const ReferencePackagesReactContextLoadingstatus = page(
  () => import('pages/reference/packages/react/context/loadingstatus/index.mdx')
)
const ReferencePackagesReactComponentsXray = page(
  () => import('pages/reference/packages/react/components/xray/index.mdx')
)
const ReferencePackagesReactComponentsYaml = page(
  () => import('pages/reference/packages/react/components/yaml/index.mdx')
)
const ReferencePackagesReactComponentsUx = page(
  () => import('pages/reference/packages/react/components/ux/index.mdx')
)
const ReferencePackagesReactComponentsUuid = page(
  () => import('pages/reference/packages/react/components/uuid/index.mdx')
)
const ReferencePackagesReactComponentsTime = page(
  () => import('pages/reference/packages/react/components/time/index.mdx')
)
const ReferencePackagesReactComponentsTable = page(
  () => import('pages/reference/packages/react/components/table/index.mdx')
)
const ReferencePackagesReactComponentsTab = page(
  () => import('pages/reference/packages/react/components/tab/index.mdx')
)
const ReferencePackagesReactComponentsStats = page(
  () => import('pages/reference/packages/react/components/stats/index.mdx')
)
const ReferencePackagesReactComponentsSpinner = page(
  () => import('pages/reference/packages/react/components/spinner/index.mdx')
)
const ReferencePackagesReactComponentsSignup = page(
  () => import('pages/reference/packages/react/components/signup/index.mdx')
)
const ReferencePackagesReactComponentsSignin = page(
  () => import('pages/reference/packages/react/components/signin/index.mdx')
)
const ReferencePackagesReactComponentsRole = page(
  () => import('pages/reference/packages/react/components/role/index.mdx')
)
const ReferencePackagesReactComponentsProfile = page(
  () => import('pages/reference/packages/react/components/profile/index.mdx')
)
const ReferencePackagesReactComponentsPopout = page(
  () => import('pages/reference/packages/react/components/popout/index.mdx')
)
const ReferencePackagesReactComponentsPattern = page(
  () => import('pages/reference/packages/react/components/pattern/index.mdx')
)
const ReferencePackagesReactComponentsPatrons = page(
  () => import('pages/reference/packages/react/components/patrons/index.mdx')
)
const ReferencePackagesReactComponentsNumber = page(
  () => import('pages/reference/packages/react/components/number/index.mdx')
)
const ReferencePackagesReactComponentsNull = page(
  () => import('pages/reference/packages/react/components/null/index.mdx')
)
const ReferencePackagesReactComponentsModal = page(
  () => import('pages/reference/packages/react/components/modal/index.mdx')
)
const ReferencePackagesReactComponentsNewsletter = page(
  () => import('pages/reference/packages/react/components/newsletter/index.mdx')
)
const ReferencePackagesReactComponentsMini = page(
  () => import('pages/reference/packages/react/components/mini/index.mdx')
)
const ReferencePackagesReactComponentsMarkdown = page(
  () => import('pages/reference/packages/react/components/markdown/index.mdx')
)
const ReferencePackagesReactComponentsLogo = page(
  () => import('pages/reference/packages/react/components/logo/index.mdx')
)
const ReferencePackagesReactComponentsLink = page(
  () => import('pages/reference/packages/react/components/link/index.mdx')
)
const ReferencePackagesReactComponentsLinedrawing = page(
  () => import('pages/reference/packages/react/components/linedrawing/index.mdx')
)
const ReferencePackagesReactComponentsLayout = page(
  () => import('pages/reference/packages/react/components/layout/index.mdx')
)
const ReferencePackagesReactComponentsKeyval = page(
  () => import('pages/reference/packages/react/components/keyval/index.mdx')
)
const ReferencePackagesReactComponentsJson = page(
  () => import('pages/reference/packages/react/components/json/index.mdx')
)
const ReferencePackagesReactComponentsInput = page(
  () => import('pages/reference/packages/react/components/input/index.mdx')
)
const ReferencePackagesReactComponentsIcon = page(
  () => import('pages/reference/packages/react/components/icon/index.mdx')
)
const ReferencePackagesReactComponentsHighlight = page(
  () => import('pages/reference/packages/react/components/highlight/index.mdx')
)
const ReferencePackagesReactComponentsHeading = page(
  () => import('pages/reference/packages/react/components/heading/index.mdx')
)
const ReferencePackagesReactComponentsEditor = page(
  () => import('pages/reference/packages/react/components/editor/index.mdx')
)
const ReferencePackagesReactComponentsEchart = page(
  () => import('pages/reference/packages/react/components/echart/index.mdx')
)
const ReferencePackagesReactComponentsDocusaurus = page(
  () => import('pages/reference/packages/react/components/docusaurus/index.mdx')
)
const ReferencePackagesReactComponentsDiffviewer = page(
  () => import('pages/reference/packages/react/components/diffviewer/index.mdx')
)
const ReferencePackagesReactComponentsCuratedset = page(
  () => import('pages/reference/packages/react/components/curatedset/index.mdx')
)
const ReferencePackagesReactComponentsControl = page(
  () => import('pages/reference/packages/react/components/control/index.mdx')
)
const ReferencePackagesReactComponentsCollection = page(
  () => import('pages/reference/packages/react/components/collection/index.mdx')
)
const ReferencePackagesReactComponentsButton = page(
  () => import('pages/reference/packages/react/components/button/index.mdx')
)
const ReferencePackagesReactComponentsBreadcrumbs = page(
  () => import('pages/reference/packages/react/components/breadcrumbs/index.mdx')
)
const ReferencePackagesReactComponentsAdmin = page(
  () => import('pages/reference/packages/react/components/admin/index.mdx')
)
const ReferencePackagesReactComponentsAccount = page(
  () => import('pages/reference/packages/react/components/account/index.mdx')
)
const ReferenceApiPartConfigStack = page(
  () => import('pages/reference/api/part/config/stack/index.mdx')
)
const ReferenceApiPartConfigPlugins = page(
  () => import('pages/reference/api/part/config/plugins/index.mdx')
)
const ReferenceApiPartConfigName = page(
  () => import('pages/reference/api/part/config/name/index.mdx')
)
const ReferenceApiPartConfigOptions = page(
  () => import('pages/reference/api/part/config/options/index.mdx')
)
const ReferenceApiPartConfigHide = page(
  () => import('pages/reference/api/part/config/hide/index.mdx')
)
const ReferenceApiPartConfigDependencies = page(
  () => import('pages/reference/api/part/config/dependencies/index.mdx')
)
const ReferenceApiPartConfigMeasurements = page(
  () => import('pages/reference/api/part/config/measurements/index.mdx')
)
const ReferenceApiPartConfigOptionsPct = page(
  () => import('pages/reference/api/part/config/options/pct/index.mdx')
)
const ReferenceApiPartConfigOptionsList = page(
  () => import('pages/reference/api/part/config/options/list/index.mdx')
)
const ReferenceApiPartConfigOptionsDeg = page(
  () => import('pages/reference/api/part/config/options/deg/index.mdx')
)
const ReferenceApiPartConfigOptionsMm = page(
  () => import('pages/reference/api/part/config/options/mm/index.mdx')
)
const ReferenceApiPartConfigOptionsConst = page(
  () => import('pages/reference/api/part/config/options/const/index.mdx')
)
const ReferenceApiPartConfigOptionsExtend = page(
  () => import('pages/reference/api/part/config/options/extend/index.mdx')
)
const ReferenceApiPartConfigOptionsBool = page(
  () => import('pages/reference/api/part/config/options/bool/index.mdx')
)
const ReferenceApiPartConfigOptionsCounter = page(
  () => import('pages/reference/api/part/config/options/counter/index.mdx')
)
const ReferenceApiPartConfigOptionsPctToabs = page(
  () => import('pages/reference/api/part/config/options/pct/toabs/index.mdx')
)
const ReferenceApiPartConfigOptionsPctFromabs = page(
  () => import('pages/reference/api/part/config/options/pct/fromabs/index.mdx')
)
const ReferenceApiPartConfigOptionsPctSnap = page(
  () => import('pages/reference/api/part/config/options/pct/snap/index.mdx')
)

// Auto-generated Routes
export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        {/* Home page */}
        <Route path="/" element={<HomePage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/reference" element={<Reference />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/howtos" element={<Howtos />} />
        <Route path="/tutorials/pattern-design" element={<TutorialsPatterndesign />} />
        <Route path="/tutorials/git" element={<TutorialsGit />} />
        <Route path="/tutorials/getting-started-mac" element={<TutorialsGettingstartedmac />} />
        <Route
          path="/tutorials/getting-started-windows"
          element={<TutorialsGettingstartedwindows />}
        />
        <Route path="/tutorials/getting-started-linux" element={<TutorialsGettingstartedlinux />} />
        <Route path="/reference/store-methods" element={<ReferenceStoremethods />} />
        <Route path="/reference/snippets" element={<ReferenceSnippets />} />
        <Route path="/reference/settings" element={<ReferenceSettings />} />
        <Route path="/reference/plugins" element={<ReferencePlugins />} />
        <Route path="/reference/packages" element={<ReferencePackages />} />
        <Route path="/reference/measurements" element={<ReferenceMeasurements />} />
        <Route path="/reference/macros" element={<ReferenceMacros />} />
        <Route path="/reference/hooks" element={<ReferenceHooks />} />
        <Route path="/reference/css" element={<ReferenceCss />} />
        <Route path="/reference/backend" element={<ReferenceBackend />} />
        <Route path="/reference/api" element={<ReferenceApi />} />
        <Route path="/guides/prerequisites" element={<GuidesPrerequisites />} />
        <Route path="/guides/plugins" element={<GuidesPlugins />} />
        <Route path="/guides/faq" element={<GuidesFaq />} />
        <Route path="/guides/designs" element={<GuidesDesigns />} />
        <Route path="/guides/code-of-conduct" element={<GuidesCodeofconduct />} />
        <Route path="/guides/best-practices" element={<GuidesBestpractices />} />
        <Route path="/howtos/help" element={<HowtosHelp />} />
        <Route path="/howtos/git" element={<HowtosGit />} />
        <Route path="/howtos/environments" element={<HowtosEnvironments />} />
        <Route path="/howtos/editors" element={<HowtosEditors />} />
        <Route path="/howtos/design" element={<HowtosDesign />} />
        <Route path="/howtos/code" element={<HowtosCode />} />
        <Route path="/tutorials/pattern-design/part3" element={<TutorialsPatterndesignPart3 />} />
        <Route path="/tutorials/pattern-design/part2" element={<TutorialsPatterndesignPart2 />} />
        <Route path="/tutorials/pattern-design/part1" element={<TutorialsPatterndesignPart1 />} />
        <Route path="/tutorials/git/video" element={<TutorialsGitVideo />} />
        <Route path="/tutorials/git/audio" element={<TutorialsGitAudio />} />
        <Route
          path="/tutorials/getting-started-mac/node-versions"
          element={<TutorialsGettingstartedmacNodeversions />}
        />
        <Route
          path="/tutorials/getting-started-mac/installing-xcode"
          element={<TutorialsGettingstartedmacInstallingxcode />}
        />
        <Route
          path="/tutorials/getting-started-mac/installing-nvm"
          element={<TutorialsGettingstartedmacInstallingnvm />}
        />
        <Route
          path="/tutorials/getting-started-mac/installing-node"
          element={<TutorialsGettingstartedmacInstallingnode />}
        />
        <Route
          path="/tutorials/getting-started-mac/dev-start"
          element={<TutorialsGettingstartedmacDevstart />}
        />
        <Route
          path="/tutorials/getting-started-mac/dev-setup"
          element={<TutorialsGettingstartedmacDevsetup />}
        />
        <Route
          path="/tutorials/getting-started-linux/node-versions"
          element={<TutorialsGettingstartedlinuxNodeversions />}
        />
        <Route
          path="/tutorials/getting-started-linux/installing-nvm"
          element={<TutorialsGettingstartedlinuxInstallingnvm />}
        />
        <Route
          path="/tutorials/getting-started-linux/installing-node"
          element={<TutorialsGettingstartedlinuxInstallingnode />}
        />
        <Route
          path="/tutorials/getting-started-linux/dev-start"
          element={<TutorialsGettingstartedlinuxDevstart />}
        />
        <Route
          path="/tutorials/getting-started-linux/dev-setup"
          element={<TutorialsGettingstartedlinuxDevsetup />}
        />
        <Route
          path="/reference/store-methods/unflag.warn"
          element={<ReferenceStoremethodsUnflag_warn />}
        />
        <Route
          path="/reference/store-methods/unflag.tip"
          element={<ReferenceStoremethodsUnflag_tip />}
        />
        <Route
          path="/reference/store-methods/unflag.preset"
          element={<ReferenceStoremethodsUnflag_preset />}
        />
        <Route
          path="/reference/store-methods/unflag.note"
          element={<ReferenceStoremethodsUnflag_note />}
        />
        <Route
          path="/reference/store-methods/unflag.info"
          element={<ReferenceStoremethodsUnflag_info />}
        />
        <Route
          path="/reference/store-methods/unflag.fixme"
          element={<ReferenceStoremethodsUnflag_fixme />}
        />
        <Route
          path="/reference/store-methods/unflag.error"
          element={<ReferenceStoremethodsUnflag_error />}
        />
        <Route
          path="/reference/store-methods/storemacroids"
          element={<ReferenceStoremethodsStoremacroids />}
        />
        <Route
          path="/reference/store-methods/removemacronodes"
          element={<ReferenceStoremethodsRemovemacronodes />}
        />
        <Route path="/reference/store-methods/pack" element={<ReferenceStoremethodsPack />} />
        <Route
          path="/reference/store-methods/log.warn"
          element={<ReferenceStoremethodsLog_warn />}
        />
        <Route
          path="/reference/store-methods/log.info"
          element={<ReferenceStoremethodsLog_info />}
        />
        <Route
          path="/reference/store-methods/log.error"
          element={<ReferenceStoremethodsLog_error />}
        />
        <Route
          path="/reference/store-methods/log.debug"
          element={<ReferenceStoremethodsLog_debug />}
        />
        <Route
          path="/reference/store-methods/getmacroids"
          element={<ReferenceStoremethodsGetmacroids />}
        />
        <Route
          path="/reference/store-methods/generatemacroids"
          element={<ReferenceStoremethodsGeneratemacroids />}
        />
        <Route
          path="/reference/store-methods/flag.warn"
          element={<ReferenceStoremethodsFlag_warn />}
        />
        <Route
          path="/reference/store-methods/flag.tip"
          element={<ReferenceStoremethodsFlag_tip />}
        />
        <Route
          path="/reference/store-methods/flag.preset"
          element={<ReferenceStoremethodsFlag_preset />}
        />
        <Route
          path="/reference/store-methods/flag.note"
          element={<ReferenceStoremethodsFlag_note />}
        />
        <Route
          path="/reference/store-methods/flag.info"
          element={<ReferenceStoremethodsFlag_info />}
        />
        <Route
          path="/reference/store-methods/flag.fixme"
          element={<ReferenceStoremethodsFlag_fixme />}
        />
        <Route
          path="/reference/store-methods/flag.error"
          element={<ReferenceStoremethodsFlag_error />}
        />
        <Route
          path="/reference/store-methods/cutlist.setgrain"
          element={<ReferenceStoremethodsCutlist_setgrain />}
        />
        <Route
          path="/reference/store-methods/cutlist.setcutonfold"
          element={<ReferenceStoremethodsCutlist_setcutonfold />}
        />
        <Route
          path="/reference/store-methods/cutlist.setcut"
          element={<ReferenceStoremethodsCutlist_setcut />}
        />
        <Route
          path="/reference/store-methods/cutlist.removegrain"
          element={<ReferenceStoremethodsCutlist_removegrain />}
        />
        <Route
          path="/reference/store-methods/cutlist.removecutonfold"
          element={<ReferenceStoremethodsCutlist_removecutonfold />}
        />
        <Route
          path="/reference/store-methods/cutlist.removecut"
          element={<ReferenceStoremethodsCutlist_removecut />}
        />
        <Route
          path="/reference/store-methods/cutlist.getgrainorigin"
          element={<ReferenceStoremethodsCutlist_getgrainorigin />}
        />
        <Route
          path="/reference/store-methods/cutlist.getcutfabrics"
          element={<ReferenceStoremethodsCutlist_getcutfabrics />}
        />
        <Route
          path="/reference/store-methods/cutlist.addcut"
          element={<ReferenceStoremethodsCutlist_addcut />}
        />
        <Route path="/reference/snippets/snap-stud" element={<ReferenceSnippetsSnapstud />} />
        <Route path="/reference/snippets/snap-socket" element={<ReferenceSnippetsSnapsocket />} />
        <Route path="/reference/snippets/notch" element={<ReferenceSnippetsNotch />} />
        <Route path="/reference/snippets/logo" element={<ReferenceSnippetsLogo />} />
        <Route path="/reference/snippets/eyelet" element={<ReferenceSnippetsEyelet />} />
        <Route
          path="/reference/snippets/buttonhole-start"
          element={<ReferenceSnippetsButtonholestart />}
        />
        <Route
          path="/reference/snippets/buttonhole-end"
          element={<ReferenceSnippetsButtonholeend />}
        />
        <Route path="/reference/snippets/buttonhole" element={<ReferenceSnippetsButtonhole />} />
        <Route path="/reference/snippets/button" element={<ReferenceSnippetsButton />} />
        <Route path="/reference/snippets/bnotch" element={<ReferenceSnippetsBnotch />} />
        <Route path="/reference/settings/units" element={<ReferenceSettingsUnits />} />
        <Route path="/reference/settings/stackprefix" element={<ReferenceSettingsStackprefix />} />
        <Route path="/reference/settings/scale" element={<ReferenceSettingsScale />} />
        <Route path="/reference/settings/sample" element={<ReferenceSettingsSample />} />
        <Route path="/reference/settings/sa" element={<ReferenceSettingsSa />} />
        <Route path="/reference/settings/paperless" element={<ReferenceSettingsPaperless />} />
        <Route path="/reference/settings/options" element={<ReferenceSettingsOptions />} />
        <Route path="/reference/settings/only" element={<ReferenceSettingsOnly />} />
        <Route
          path="/reference/settings/measurements"
          element={<ReferenceSettingsMeasurements />}
        />
        <Route path="/reference/settings/margin" element={<ReferenceSettingsMargin />} />
        <Route path="/reference/settings/locale" element={<ReferenceSettingsLocale />} />
        <Route path="/reference/settings/layout" element={<ReferenceSettingsLayout />} />
        <Route path="/reference/settings/idprefix" element={<ReferenceSettingsIdprefix />} />
        <Route path="/reference/settings/expand" element={<ReferenceSettingsExpand />} />
        <Route path="/reference/settings/embed" element={<ReferenceSettingsEmbed />} />
        <Route path="/reference/settings/complete" element={<ReferenceSettingsComplete />} />
        <Route
          path="/reference/settings/absoluteoptions"
          element={<ReferenceSettingsAbsoluteoptions />}
        />
        <Route
          path="/reference/plugins/versionfree-svg"
          element={<ReferencePluginsVersionfreesvg />}
        />
        <Route path="/reference/plugins/transform" element={<ReferencePluginsTransform />} />
        <Route path="/reference/plugins/timing" element={<ReferencePluginsTiming />} />
        <Route path="/reference/plugins/theme" element={<ReferencePluginsTheme />} />
        <Route path="/reference/plugins/svgattr" element={<ReferencePluginsSvgattr />} />
        <Route path="/reference/plugins/sprinkle" element={<ReferencePluginsSprinkle />} />
        <Route path="/reference/plugins/round" element={<ReferencePluginsRound />} />
        <Route path="/reference/plugins/ringsector" element={<ReferencePluginsRingsector />} />
        <Route path="/reference/plugins/path-utils" element={<ReferencePluginsPathutils />} />
        <Route path="/reference/plugins/mirror" element={<ReferencePluginsMirror />} />
        <Route path="/reference/plugins/measurements" element={<ReferencePluginsMeasurements />} />
        <Route path="/reference/plugins/i18n" element={<ReferencePluginsI18n />} />
        <Route path="/reference/plugins/gore" element={<ReferencePluginsGore />} />
        <Route path="/reference/plugins/flip" element={<ReferencePluginsFlip />} />
        <Route path="/reference/plugins/core" element={<ReferencePluginsCore />} />
        <Route path="/reference/plugins/bust" element={<ReferencePluginsBust />} />
        <Route path="/reference/plugins/bin-pack" element={<ReferencePluginsBinpack />} />
        <Route path="/reference/plugins/annotations" element={<ReferencePluginsAnnotations />} />
        <Route path="/reference/packages/utils" element={<ReferencePackagesUtils />} />
        <Route path="/reference/packages/studio" element={<ReferencePackagesStudio />} />
        <Route path="/reference/packages/snapseries" element={<ReferencePackagesSnapseries />} />
        <Route path="/reference/packages/react" element={<ReferencePackagesReact />} />
        <Route
          path="/reference/packages/prettier-config"
          element={<ReferencePackagesPrettierconfig />}
        />
        <Route path="/reference/packages/models" element={<ReferencePackagesModels />} />
        <Route path="/reference/packages/i18n" element={<ReferencePackagesI18n />} />
        <Route path="/reference/packages/core" element={<ReferencePackagesCore />} />
        <Route path="/reference/packages/config" element={<ReferencePackagesConfig />} />
        <Route path="/reference/packages/collection" element={<ReferencePackagesCollection />} />
        <Route path="/reference/macros/vd" element={<ReferenceMacrosVd />} />
        <Route path="/reference/macros/transform" element={<ReferenceMacrosTransform />} />
        <Route path="/reference/macros/title" element={<ReferenceMacrosTitle />} />
        <Route path="/reference/macros/sprinkle" element={<ReferenceMacrosSprinkle />} />
        <Route path="/reference/macros/sewtogether" element={<ReferenceMacrosSewtogether />} />
        <Route path="/reference/macros/scalebox" element={<ReferenceMacrosScalebox />} />
        <Route path="/reference/macros/sa" element={<ReferenceMacrosSa />} />
        <Route path="/reference/macros/round" element={<ReferenceMacrosRound />} />
        <Route path="/reference/macros/rmvd" element={<ReferenceMacrosRmvd />} />
        <Route path="/reference/macros/rmtitle" element={<ReferenceMacrosRmtitle />} />
        <Route path="/reference/macros/rmsewtogether" element={<ReferenceMacrosRmsewtogether />} />
        <Route path="/reference/macros/rmscalebox" element={<ReferenceMacrosRmscalebox />} />
        <Route path="/reference/macros/rmringsector" element={<ReferenceMacrosRmringsector />} />
        <Route path="/reference/macros/rmpleat" element={<ReferenceMacrosRmpleat />} />
        <Route path="/reference/macros/rmpd" element={<ReferenceMacrosRmpd />} />
        <Route path="/reference/macros/rmminiscale" element={<ReferenceMacrosRmminiscale />} />
        <Route path="/reference/macros/rmld" element={<ReferenceMacrosRmld />} />
        <Route path="/reference/macros/rmhd" element={<ReferenceMacrosRmhd />} />
        <Route path="/reference/macros/rmgrainline" element={<ReferenceMacrosRmgrainline />} />
        <Route path="/reference/macros/rmcutonfold" element={<ReferenceMacrosRmcutonfold />} />
        <Route path="/reference/macros/rmcrossbox" element={<ReferenceMacrosRmcrossbox />} />
        <Route
          path="/reference/macros/rmbartackfractionalong"
          element={<ReferenceMacrosRmbartackfractionalong />}
        />
        <Route
          path="/reference/macros/rmbartackalong"
          element={<ReferenceMacrosRmbartackalong />}
        />
        <Route path="/reference/macros/rmbartack" element={<ReferenceMacrosRmbartack />} />
        <Route path="/reference/macros/rmbannerbox" element={<ReferenceMacrosRmbannerbox />} />
        <Route path="/reference/macros/rmbanner" element={<ReferenceMacrosRmbanner />} />
        <Route path="/reference/macros/rmavd" element={<ReferenceMacrosRmavd />} />
        <Route path="/reference/macros/rmapd" element={<ReferenceMacrosRmapd />} />
        <Route path="/reference/macros/rmald" element={<ReferenceMacrosRmald />} />
        <Route path="/reference/macros/rmahd" element={<ReferenceMacrosRmahd />} />
        <Route path="/reference/macros/rmad" element={<ReferenceMacrosRmad />} />
        <Route path="/reference/macros/ringsector" element={<ReferenceMacrosRingsector />} />
        <Route path="/reference/macros/pleat" element={<ReferenceMacrosPleat />} />
        <Route path="/reference/macros/pd" element={<ReferenceMacrosPd />} />
        <Route path="/reference/macros/offset" element={<ReferenceMacrosOffset />} />
        <Route path="/reference/macros/mirror" element={<ReferenceMacrosMirror />} />
        <Route path="/reference/macros/miniscale" element={<ReferenceMacrosMiniscale />} />
        <Route path="/reference/macros/ld" element={<ReferenceMacrosLd />} />
        <Route path="/reference/macros/join" element={<ReferenceMacrosJoin />} />
        <Route path="/reference/macros/hem" element={<ReferenceMacrosHem />} />
        <Route path="/reference/macros/hd" element={<ReferenceMacrosHd />} />
        <Route path="/reference/macros/grainline" element={<ReferenceMacrosGrainline />} />
        <Route path="/reference/macros/gore" element={<ReferenceMacrosGore />} />
        <Route path="/reference/macros/flip" element={<ReferenceMacrosFlip />} />
        <Route path="/reference/macros/cutonfold" element={<ReferenceMacrosCutonfold />} />
        <Route path="/reference/macros/crossbox" element={<ReferenceMacrosCrossbox />} />
        <Route
          path="/reference/macros/bartackfractionalong"
          element={<ReferenceMacrosBartackfractionalong />}
        />
        <Route path="/reference/macros/bartackalong" element={<ReferenceMacrosBartackalong />} />
        <Route path="/reference/macros/bartack" element={<ReferenceMacrosBartack />} />
        <Route path="/reference/macros/bannerbox" element={<ReferenceMacrosBannerbox />} />
        <Route path="/reference/macros/banner" element={<ReferenceMacrosBanner />} />
        <Route path="/reference/hooks/presetdraft" element={<ReferenceHooksPresetdraft />} />
        <Route path="/reference/hooks/presample" element={<ReferenceHooksPresample />} />
        <Route path="/reference/hooks/prerender" element={<ReferenceHooksPrerender />} />
        <Route path="/reference/hooks/prepartdraft" element={<ReferenceHooksPrepartdraft />} />
        <Route path="/reference/hooks/prelayout" element={<ReferenceHooksPrelayout />} />
        <Route path="/reference/hooks/preinit" element={<ReferenceHooksPreinit />} />
        <Route path="/reference/hooks/predraft" element={<ReferenceHooksPredraft />} />
        <Route path="/reference/hooks/postsetdraft" element={<ReferenceHooksPostsetdraft />} />
        <Route path="/reference/hooks/postsample" element={<ReferenceHooksPostsample />} />
        <Route path="/reference/hooks/postrender" element={<ReferenceHooksPostrender />} />
        <Route path="/reference/hooks/postpartdraft" element={<ReferenceHooksPostpartdraft />} />
        <Route path="/reference/hooks/postlayout" element={<ReferenceHooksPostlayout />} />
        <Route path="/reference/hooks/postinit" element={<ReferenceHooksPostinit />} />
        <Route path="/reference/hooks/postdraft" element={<ReferenceHooksPostdraft />} />
        <Route path="/reference/hooks/inserttext" element={<ReferenceHooksInserttext />} />
        <Route path="/reference/api/svg" element={<ReferenceApiSvg />} />
        <Route path="/reference/api/store" element={<ReferenceApiStore />} />
        <Route path="/reference/api/utils" element={<ReferenceApiUtils />} />
        <Route path="/reference/api/stack" element={<ReferenceApiStack />} />
        <Route path="/reference/api/snippet" element={<ReferenceApiSnippet />} />
        <Route path="/reference/api/point" element={<ReferenceApiPoint />} />
        <Route path="/reference/api/pattern" element={<ReferenceApiPattern />} />
        <Route path="/reference/api/part" element={<ReferenceApiPart />} />
        <Route path="/reference/api/path" element={<ReferenceApiPath />} />
        <Route path="/reference/api/design" element={<ReferenceApiDesign />} />
        <Route path="/reference/api/attributes" element={<ReferenceApiAttributes />} />
        <Route path="/reference/api/defs" element={<ReferenceApiDefs />} />
        <Route path="/guides/faq/is-copying-ok" element={<GuidesFaqIscopyingok />} />
        <Route path="/guides/designs/store" element={<GuidesDesignsStore />} />
        <Route path="/guides/designs/stacks" element={<GuidesDesignsStacks />} />
        <Route path="/guides/designs/snippets" element={<GuidesDesignsSnippets />} />
        <Route path="/guides/designs/sets" element={<GuidesDesignsSets />} />
        <Route path="/guides/designs/points" element={<GuidesDesignsPoints />} />
        <Route path="/guides/designs/pattern" element={<GuidesDesignsPattern />} />
        <Route path="/guides/designs/paths" element={<GuidesDesignsPaths />} />
        <Route path="/guides/designs/parts" element={<GuidesDesignsParts />} />
        <Route path="/howtos/git/save-often" element={<HowtosGitSaveoften />} />
        <Route
          path="/howtos/git/editing-content-on-github"
          element={<HowtosGitEditingcontentongithub />}
        />
        <Route path="/howtos/git/ammend" element={<HowtosGitAmmend />} />
        <Route path="/howtos/environments/nodejs" element={<HowtosEnvironmentsNodejs />} />
        <Route path="/howtos/environments/browser" element={<HowtosEnvironmentsBrowser />} />
        <Route path="/howtos/editors/showcase" element={<HowtosEditorsShowcase />} />
        <Route path="/howtos/editors/frontmatter" element={<HowtosEditorsFrontmatter />} />
        <Route path="/howtos/editors/blogpost" element={<HowtosEditorsBlogpost />} />
        <Route path="/howtos/design/trace" element={<HowtosDesignTrace />} />
        <Route path="/howtos/design/sprinkle-snippets" element={<HowtosDesignSprinklesnippets />} />
        <Route path="/howtos/design/slash-spread" element={<HowtosDesignSlashspread />} />
        <Route path="/howtos/design/seam-allowance" element={<HowtosDesignSeamallowance />} />
        <Route path="/howtos/design/fit-sleeve" element={<HowtosDesignFitsleeve />} />
        <Route path="/howtos/design/cutlist" element={<HowtosDesignCutlist />} />
        <Route path="/howtos/code/text-whitespace" element={<HowtosCodeTextwhitespace />} />
        <Route path="/howtos/code/storing-path-length" element={<HowtosCodeStoringpathlength />} />
        <Route path="/howtos/code/store" element={<HowtosCodeStore />} />
        <Route path="/howtos/code/shared-dimensions" element={<HowtosCodeShareddimensions />} />
        <Route path="/howtos/code/macros" element={<HowtosCodeMacros />} />
        <Route path="/howtos/code/hide-paths-show-text" element={<HowtosCodeHidepathsshowtext />} />
        <Route path="/howtos/code/hide-paths" element={<HowtosCodeHidepaths />} />
        <Route path="/howtos/code/from" element={<HowtosCodeFrom />} />
        <Route path="/howtos/code/drawing-circles" element={<HowtosCodeDrawingcircles />} />
        <Route path="/howtos/code/create-snippet" element={<HowtosCodeCreatesnippet />} />
        <Route path="/howtos/code/create-new-design" element={<HowtosCodeCreatenewdesign />} />
        <Route path="/howtos/code/attributes" element={<HowtosCodeAttributes />} />
        <Route path="/howtos/code/after" element={<HowtosCodeAfter />} />
        <Route path="/howtos/code/adding-text" element={<HowtosCodeAddingtext />} />
        <Route path="/howtos/code/adding-snippets" element={<HowtosCodeAddingsnippets />} />
        <Route path="/howtos/code/adding-points" element={<HowtosCodeAddingpoints />} />
        <Route path="/howtos/code/adding-paths" element={<HowtosCodeAddingpaths />} />
        <Route path="/howtos/code/adding-parts" element={<HowtosCodeAddingparts />} />
        <Route path="/howtos/code/accessing-options" element={<HowtosCodeAccessingoptions />} />
        <Route
          path="/howtos/code/accessing-measurements"
          element={<HowtosCodeAccessingmeasurements />}
        />
        <Route
          path="/tutorials/pattern-design/part3/tests"
          element={<TutorialsPatterndesignPart3Tests />}
        />
        <Route
          path="/tutorials/pattern-design/part3/sa"
          element={<TutorialsPatterndesignPart3Sa />}
        />
        <Route
          path="/tutorials/pattern-design/part3/paperless"
          element={<TutorialsPatterndesignPart3Paperless />}
        />
        <Route
          path="/tutorials/pattern-design/part3/menu"
          element={<TutorialsPatterndesignPart3Menu />}
        />
        <Route
          path="/tutorials/pattern-design/part3/flag"
          element={<TutorialsPatterndesignPart3Flag />}
        />
        <Route
          path="/tutorials/pattern-design/part3/i18n"
          element={<TutorialsPatterndesignPart3I18n />}
        />
        <Route
          path="/tutorials/pattern-design/part3/expand"
          element={<TutorialsPatterndesignPart3Expand />}
        />
        <Route
          path="/tutorials/pattern-design/part3/conclusion"
          element={<TutorialsPatterndesignPart3Conclusion />}
        />
        <Route
          path="/tutorials/pattern-design/part3/complete"
          element={<TutorialsPatterndesignPart3Complete />}
        />
        <Route
          path="/tutorials/pattern-design/part3/annotations"
          element={<TutorialsPatterndesignPart3Annotations />}
        />
        <Route
          path="/tutorials/pattern-design/part2/shaping-the-straps"
          element={<TutorialsPatterndesignPart2Shapingthestraps />}
        />
        <Route
          path="/tutorials/pattern-design/part2/rounding-the-corners"
          element={<TutorialsPatterndesignPart2Roundingthecorners />}
        />
        <Route
          path="/tutorials/pattern-design/part2/our-first-part"
          element={<TutorialsPatterndesignPart2Ourfirstpart />}
        />
        <Route
          path="/tutorials/pattern-design/part2/our-first-design"
          element={<TutorialsPatterndesignPart2Ourfirstdesign />}
        />
        <Route
          path="/tutorials/pattern-design/part2/fitting-the-neck-opening"
          element={<TutorialsPatterndesignPart2Fittingtheneckopening />}
        />
        <Route
          path="/tutorials/pattern-design/part2/drawing-the-straps"
          element={<TutorialsPatterndesignPart2Drawingthestraps />}
        />
        <Route
          path="/tutorials/pattern-design/part2/drawing-the-bib-outline"
          element={<TutorialsPatterndesignPart2Drawingthebiboutline />}
        />
        <Route
          path="/tutorials/pattern-design/part2/draft-method"
          element={<TutorialsPatterndesignPart2Draftmethod />}
        />
        <Route
          path="/tutorials/pattern-design/part2/creating-the-closure"
          element={<TutorialsPatterndesignPart2Creatingtheclosure />}
        />
        <Route
          path="/tutorials/pattern-design/part2/constructing-the-neck-opening"
          element={<TutorialsPatterndesignPart2Constructingtheneckopening />}
        />
        <Route
          path="/tutorials/pattern-design/part2/conclusion"
          element={<TutorialsPatterndesignPart2Conclusion />}
        />
        <Route
          path="/tutorials/pattern-design/part2/completing-the-neck-opening"
          element={<TutorialsPatterndesignPart2Completingtheneckopening />}
        />
        <Route
          path="/tutorials/pattern-design/part2/avoiding-overlap"
          element={<TutorialsPatterndesignPart2Avoidingoverlap />}
        />
        <Route
          path="/tutorials/pattern-design/part2/adding-options"
          element={<TutorialsPatterndesignPart2Addingoptions />}
        />
        <Route
          path="/tutorials/pattern-design/part2/adding-measurements"
          element={<TutorialsPatterndesignPart2Addingmeasurements />}
        />
        <Route
          path="/tutorials/pattern-design/part1/structure"
          element={<TutorialsPatterndesignPart1Structure />}
        />
        <Route
          path="/tutorials/pattern-design/part1/sde"
          element={<TutorialsPatterndesignPart1Sde />}
        />
        <Route
          path="/tutorials/pattern-design/part1/nodejs"
          element={<TutorialsPatterndesignPart1Nodejs />}
        />
        <Route
          path="/tutorials/pattern-design/part1/new-design"
          element={<TutorialsPatterndesignPart1Newdesign />}
        />
        <Route path="/reference/packages/react/hooks" element={<ReferencePackagesReactHooks />} />
        <Route
          path="/reference/packages/react/context"
          element={<ReferencePackagesReactContext />}
        />
        <Route
          path="/reference/packages/react/components"
          element={<ReferencePackagesReactComponents />}
        />
        <Route path="/reference/api/svg/style" element={<ReferenceApiSvgStyle />} />
        <Route path="/reference/api/svg/pattern" element={<ReferenceApiSvgPattern />} />
        <Route path="/reference/api/svg/layout" element={<ReferenceApiSvgLayout />} />
        <Route path="/reference/api/svg/render" element={<ReferenceApiSvgRender />} />
        <Route path="/reference/api/svg/defs" element={<ReferenceApiSvgDefs />} />
        <Route path="/reference/api/svg/attributes" element={<ReferenceApiSvgAttributes />} />
        <Route path="/reference/api/svg/asrenderprops" element={<ReferenceApiSvgAsrenderprops />} />
        <Route path="/reference/api/store/unset" element={<ReferenceApiStoreUnset />} />
        <Route path="/reference/api/store/setifunset" element={<ReferenceApiStoreSetifunset />} />
        <Route path="/reference/api/store/set" element={<ReferenceApiStoreSet />} />
        <Route path="/reference/api/store/push" element={<ReferenceApiStorePush />} />
        <Route path="/reference/api/store/logs" element={<ReferenceApiStoreLogs />} />
        <Route path="/reference/api/store/get" element={<ReferenceApiStoreGet />} />
        <Route path="/reference/api/store/extend" element={<ReferenceApiStoreExtend />} />
        <Route path="/reference/api/utils/units" element={<ReferenceApiUtilsUnits />} />
        <Route path="/reference/api/utils/splitcurve" element={<ReferenceApiUtilsSplitcurve />} />
        <Route
          path="/reference/api/utils/stretchtoscale"
          element={<ReferenceApiUtilsStretchtoscale />}
        />
        <Route path="/reference/api/utils/round" element={<ReferenceApiUtilsRound />} />
        <Route
          path="/reference/api/utils/projectpointontoline"
          element={<ReferenceApiUtilsProjectpointontoline />}
        />
        <Route path="/reference/api/utils/rad2deg" element={<ReferenceApiUtilsRad2deg />} />
        <Route
          path="/reference/api/utils/projectpointontocurve"
          element={<ReferenceApiUtilsProjectpointontocurve />}
        />
        <Route path="/reference/api/utils/pointonline" element={<ReferenceApiUtilsPointonline />} />
        <Route
          path="/reference/api/utils/pointoncurve"
          element={<ReferenceApiUtilsPointoncurve />}
        />
        <Route path="/reference/api/utils/pointonbeam" element={<ReferenceApiUtilsPointonbeam />} />
        <Route
          path="/reference/api/utils/pctbasedonsa"
          element={<ReferenceApiUtilsPctbasedonsa />}
        />
        <Route path="/reference/api/utils/pctbasedon" element={<ReferenceApiUtilsPctbasedon />} />
        <Route
          path="/reference/api/utils/mergeoptions"
          element={<ReferenceApiUtilsMergeoptions />}
        />
        <Route path="/reference/api/utils/mergei18n" element={<ReferenceApiUtilsMergei18n />} />
        <Route
          path="/reference/api/utils/linesintersect"
          element={<ReferenceApiUtilsLinesintersect />}
        />
        <Route
          path="/reference/api/utils/lineintersectscurve"
          element={<ReferenceApiUtilsLineintersectscurve />}
        />
        <Route
          path="/reference/api/utils/lineintersectscircle"
          element={<ReferenceApiUtilsLineintersectscircle />}
        />
        <Route path="/reference/api/utils/hidepresets" element={<ReferenceApiUtilsHidepresets />} />
        <Route path="/reference/api/utils/goldenratio" element={<ReferenceApiUtilsGoldenratio />} />
        <Route
          path="/reference/api/utils/gettransformedbounds"
          element={<ReferenceApiUtilsGettransformedbounds />}
        />
        <Route
          path="/reference/api/utils/generatestacktransform"
          element={<ReferenceApiUtilsGeneratestacktransform />}
        />
        <Route path="/reference/api/utils/deg2rad" element={<ReferenceApiUtilsDeg2rad />} />
        <Route
          path="/reference/api/utils/curvesintersect"
          element={<ReferenceApiUtilsCurvesintersect />}
        />
        <Route
          path="/reference/api/utils/curveparameterfrompoint"
          element={<ReferenceApiUtilsCurveparameterfrompoint />}
        />
        <Route
          path="/reference/api/utils/curveintersectsy"
          element={<ReferenceApiUtilsCurveintersectsy />}
        />
        <Route
          path="/reference/api/utils/curveintersectsx"
          element={<ReferenceApiUtilsCurveintersectsx />}
        />
        <Route
          path="/reference/api/utils/combinetransforms"
          element={<ReferenceApiUtilsCombinetransforms />}
        />
        <Route path="/reference/api/utils/curveedge" element={<ReferenceApiUtilsCurveedge />} />
        <Route
          path="/reference/api/utils/circlesintersect"
          element={<ReferenceApiUtilsCirclesintersect />}
        />
        <Route path="/reference/api/utils/cbqc" element={<ReferenceApiUtilsCbqc />} />
        <Route path="/reference/api/utils/capitalize" element={<ReferenceApiUtilsCapitalize />} />
        <Route
          path="/reference/api/utils/beamsintersect"
          element={<ReferenceApiUtilsBeamsintersect />}
        />
        <Route
          path="/reference/api/utils/beamintersectsy"
          element={<ReferenceApiUtilsBeamintersectsy />}
        />
        <Route
          path="/reference/api/utils/beamintersectsx"
          element={<ReferenceApiUtilsBeamintersectsx />}
        />
        <Route
          path="/reference/api/utils/beamintersectsline"
          element={<ReferenceApiUtilsBeamintersectsline />}
        />
        <Route
          path="/reference/api/utils/beamintersectscurve"
          element={<ReferenceApiUtilsBeamintersectscurve />}
        />
        <Route
          path="/reference/api/utils/beamintersectscircle"
          element={<ReferenceApiUtilsBeamintersectscircle />}
        />
        <Route
          path="/reference/api/utils/applytransformtopoint"
          element={<ReferenceApiUtilsApplytransformtopoint />}
        />
        <Route path="/reference/api/stack/home" element={<ReferenceApiStackHome />} />
        <Route
          path="/reference/api/stack/getpartnames"
          element={<ReferenceApiStackGetpartnames />}
        />
        <Route path="/reference/api/stack/getanchor" element={<ReferenceApiStackGetanchor />} />
        <Route
          path="/reference/api/stack/generatetransform"
          element={<ReferenceApiStackGeneratetransform />}
        />
        <Route path="/reference/api/stack/getpartlist" element={<ReferenceApiStackGetpartlist />} />
        <Route path="/reference/api/stack/attr" element={<ReferenceApiStackAttr />} />
        <Route
          path="/reference/api/stack/asrenderprops"
          element={<ReferenceApiStackAsrenderprops />}
        />
        <Route path="/reference/api/stack/addpart" element={<ReferenceApiStackAddpart />} />
        <Route path="/reference/api/snippet/scale" element={<ReferenceApiSnippetScale />} />
        <Route path="/reference/api/snippet/rotate" element={<ReferenceApiSnippetRotate />} />
        <Route path="/reference/api/snippet/clone" element={<ReferenceApiSnippetClone />} />
        <Route path="/reference/api/snippet/attr" element={<ReferenceApiSnippetAttr />} />
        <Route
          path="/reference/api/snippet/asrenderprops"
          element={<ReferenceApiSnippetAsrenderprops />}
        />
        <Route path="/reference/api/point/slope" element={<ReferenceApiPointSlope />} />
        <Route
          path="/reference/api/point/sitsroughlyon"
          element={<ReferenceApiPointSitsroughlyon />}
        />
        <Route path="/reference/api/point/translate" element={<ReferenceApiPointTranslate />} />
        <Route path="/reference/api/point/sitson" element={<ReferenceApiPointSitson />} />
        <Route
          path="/reference/api/point/shifttowards"
          element={<ReferenceApiPointShifttowards />}
        />
        <Route
          path="/reference/api/point/shiftoutwards"
          element={<ReferenceApiPointShiftoutwards />}
        />
        <Route
          path="/reference/api/point/shiftfractiontowards"
          element={<ReferenceApiPointShiftfractiontowards />}
        />
        <Route path="/reference/api/point/shift" element={<ReferenceApiPointShift />} />
        <Route path="/reference/api/point/settext" element={<ReferenceApiPointSettext />} />
        <Route path="/reference/api/point/setcircle" element={<ReferenceApiPointSetcircle />} />
        <Route path="/reference/api/point/rotate" element={<ReferenceApiPointRotate />} />
        <Route path="/reference/api/point/flipy" element={<ReferenceApiPointFlipy />} />
        <Route path="/reference/api/point/flipx" element={<ReferenceApiPointFlipx />} />
        <Route path="/reference/api/point/dx" element={<ReferenceApiPointDx />} />
        <Route path="/reference/api/point/dy" element={<ReferenceApiPointDy />} />
        <Route path="/reference/api/point/dist" element={<ReferenceApiPointDist />} />
        <Route path="/reference/api/point/copy" element={<ReferenceApiPointCopy />} />
        <Route path="/reference/api/point/clone" element={<ReferenceApiPointClone />} />
        <Route path="/reference/api/point/attr" element={<ReferenceApiPointAttr />} />
        <Route
          path="/reference/api/point/asrenderprops"
          element={<ReferenceApiPointAsrenderprops />}
        />
        <Route path="/reference/api/point/angle" element={<ReferenceApiPointAngle />} />
        <Route path="/reference/api/point/addtext" element={<ReferenceApiPointAddtext />} />
        <Route path="/reference/api/point/addcircle" element={<ReferenceApiPointAddcircle />} />
        <Route path="/reference/api/pattern/use" element={<ReferenceApiPatternUse />} />
        <Route
          path="/reference/api/pattern/sampleoption"
          element={<ReferenceApiPatternSampleoption />}
        />
        <Route
          path="/reference/api/pattern/samplemeasurement"
          element={<ReferenceApiPatternSamplemeasurement />}
        />
        <Route path="/reference/api/pattern/sample" element={<ReferenceApiPatternSample />} />
        <Route
          path="/reference/api/pattern/samplemodels"
          element={<ReferenceApiPatternSamplemodels />}
        />
        <Route path="/reference/api/pattern/render" element={<ReferenceApiPatternRender />} />
        <Route path="/reference/api/pattern/on" element={<ReferenceApiPatternOn />} />
        <Route
          path="/reference/api/pattern/getrenderprops"
          element={<ReferenceApiPatternGetrenderprops />}
        />
        <Route path="/reference/api/pattern/getlogs" element={<ReferenceApiPatternGetlogs />} />
        <Route path="/reference/api/pattern/getconfig" element={<ReferenceApiPatternGetconfig />} />
        <Route
          path="/reference/api/pattern/draftpartforset"
          element={<ReferenceApiPatternDraftpartforset />}
        />
        <Route path="/reference/api/pattern/draft" element={<ReferenceApiPatternDraft />} />
        <Route path="/reference/api/pattern/addpart" element={<ReferenceApiPatternAddpart />} />
        <Route path="/reference/api/part/units" element={<ReferenceApiPartUnits />} />
        <Route path="/reference/api/part/unhide" element={<ReferenceApiPartUnhide />} />
        <Route path="/reference/api/part/shorthand" element={<ReferenceApiPartShorthand />} />
        <Route path="/reference/api/part/hide" element={<ReferenceApiPartHide />} />
        <Route path="/reference/api/part/sethidden" element={<ReferenceApiPartSethidden />} />
        <Route path="/reference/api/part/getid" element={<ReferenceApiPartGetid />} />
        <Route path="/reference/api/part/draft" element={<ReferenceApiPartDraft />} />
        <Route path="/reference/api/part/config" element={<ReferenceApiPartConfig />} />
        <Route path="/reference/api/part/attr" element={<ReferenceApiPartAttr />} />
        <Route
          path="/reference/api/part/asrenderprops"
          element={<ReferenceApiPartAsrenderprops />}
        />
        <Route path="/reference/api/path/unhide" element={<ReferenceApiPathUnhide />} />
        <Route path="/reference/api/path/ucurve" element={<ReferenceApiPathUcurve />} />
        <Route path="/reference/api/path/trim" element={<ReferenceApiPathTrim />} />
        <Route path="/reference/api/path/translate" element={<ReferenceApiPathTranslate />} />
        <Route path="/reference/api/path/start" element={<ReferenceApiPathStart />} />
        <Route path="/reference/api/path/split" element={<ReferenceApiPathSplit />} />
        <Route path="/reference/api/path/smurve_" element={<ReferenceApiPathSmurve_ />} />
        <Route path="/reference/api/path/smurve" element={<ReferenceApiPathSmurve />} />
        <Route
          path="/reference/api/path/shiftfractionalong"
          element={<ReferenceApiPathShiftfractionalong />}
        />
        <Route path="/reference/api/path/shiftalong" element={<ReferenceApiPathShiftalong />} />
        <Route path="/reference/api/path/settext" element={<ReferenceApiPathSettext />} />
        <Route path="/reference/api/path/sethidden" element={<ReferenceApiPathSethidden />} />
        <Route path="/reference/api/path/setclass" element={<ReferenceApiPathSetclass />} />
        <Route path="/reference/api/path/roughlength" element={<ReferenceApiPathRoughlength />} />
        <Route path="/reference/api/path/rotate" element={<ReferenceApiPathRotate />} />
        <Route path="/reference/api/path/reverse" element={<ReferenceApiPathReverse />} />
        <Route path="/reference/api/path/projectpoint" element={<ReferenceApiPathProjectpoint />} />
        <Route path="/reference/api/path/offset" element={<ReferenceApiPathOffset />} />
        <Route path="/reference/api/path/noop" element={<ReferenceApiPathNoop />} />
        <Route path="/reference/api/path/move" element={<ReferenceApiPathMove />} />
        <Route path="/reference/api/path/measurealong" element={<ReferenceApiPathMeasurealong />} />
        <Route path="/reference/api/path/line" element={<ReferenceApiPathLine />} />
        <Route path="/reference/api/path/join" element={<ReferenceApiPathJoin />} />
        <Route path="/reference/api/path/length" element={<ReferenceApiPathLength />} />
        <Route path="/reference/api/path/intersectsy" element={<ReferenceApiPathIntersectsy />} />
        <Route path="/reference/api/path/intersectsx" element={<ReferenceApiPathIntersectsx />} />
        <Route
          path="/reference/api/path/intersectsbeam"
          element={<ReferenceApiPathIntersectsbeam />}
        />
        <Route path="/reference/api/path/intersects" element={<ReferenceApiPathIntersects />} />
        <Route path="/reference/api/path/insop" element={<ReferenceApiPathInsop />} />
        <Route path="/reference/api/path/hide" element={<ReferenceApiPathHide />} />
        <Route path="/reference/api/path/end" element={<ReferenceApiPathEnd />} />
        <Route path="/reference/api/path/edge" element={<ReferenceApiPathEdge />} />
        <Route path="/reference/api/path/divide" element={<ReferenceApiPathDivide />} />
        <Route path="/reference/api/path/curve_" element={<ReferenceApiPathCurve_ />} />
        <Route path="/reference/api/path/curve" element={<ReferenceApiPathCurve />} />
        <Route path="/reference/api/path/combine" element={<ReferenceApiPathCombine />} />
        <Route path="/reference/api/path/close" element={<ReferenceApiPathClose />} />
        <Route path="/reference/api/path/clone" element={<ReferenceApiPathClone />} />
        <Route path="/reference/api/path/clean" element={<ReferenceApiPathClean />} />
        <Route
          path="/reference/api/path/circlesegment"
          element={<ReferenceApiPathCirclesegment />}
        />
        <Route path="/reference/api/path/attr" element={<ReferenceApiPathAttr />} />
        <Route
          path="/reference/api/path/asrenderprops"
          element={<ReferenceApiPathAsrenderprops />}
        />
        <Route path="/reference/api/path/bbox" element={<ReferenceApiPathBbox />} />
        <Route path="/reference/api/path/aspathstring" element={<ReferenceApiPathAspathstring />} />
        <Route path="/reference/api/path/angleat" element={<ReferenceApiPathAngleat />} />
        <Route path="/reference/api/path/addtext" element={<ReferenceApiPathAddtext />} />
        <Route path="/reference/api/path/addclass" element={<ReferenceApiPathAddclass />} />
        <Route
          path="/reference/api/attributes/setifunset"
          element={<ReferenceApiAttributesSetifunset />}
        />
        <Route path="/reference/api/attributes/set" element={<ReferenceApiAttributesSet />} />
        <Route
          path="/reference/api/attributes/renderifprefixis"
          element={<ReferenceApiAttributesRenderifprefixis />}
        />
        <Route
          path="/reference/api/attributes/renderascss"
          element={<ReferenceApiAttributesRenderascss />}
        />
        <Route path="/reference/api/attributes/render" element={<ReferenceApiAttributesRender />} />
        <Route path="/reference/api/attributes/remove" element={<ReferenceApiAttributesRemove />} />
        <Route
          path="/reference/api/attributes/getasarray"
          element={<ReferenceApiAttributesGetasarray />}
        />
        <Route path="/reference/api/attributes/get" element={<ReferenceApiAttributesGet />} />
        <Route
          path="/reference/api/attributes/asrenderprops"
          element={<ReferenceApiAttributesAsrenderprops />}
        />
        <Route
          path="/reference/api/attributes/aspropsifprefixis"
          element={<ReferenceApiAttributesAspropsifprefixis />}
        />
        <Route path="/reference/api/attributes/clone" element={<ReferenceApiAttributesClone />} />
        <Route path="/reference/api/attributes/add" element={<ReferenceApiAttributesAdd />} />
        <Route path="/reference/api/defs/setifunset" element={<ReferenceApiDefsSetifunset />} />
        <Route path="/reference/api/defs/set" element={<ReferenceApiDefsSet />} />
        <Route path="/reference/api/defs/render" element={<ReferenceApiDefsRender />} />
        <Route path="/reference/api/defs/remove" element={<ReferenceApiDefsRemove />} />
        <Route path="/reference/api/defs/get" element={<ReferenceApiDefsGet />} />
        <Route path="/reference/api/defs/clone" element={<ReferenceApiDefsClone />} />
        <Route
          path="/reference/api/defs/asrenderprops"
          element={<ReferenceApiDefsAsrenderprops />}
        />
        <Route
          path="/howtos/editors/frontmatter/structure"
          element={<HowtosEditorsFrontmatterStructure />}
        />
        <Route
          path="/howtos/editors/frontmatter/lists"
          element={<HowtosEditorsFrontmatterLists />}
        />
        <Route
          path="/howtos/editors/frontmatter/multi-line"
          element={<HowtosEditorsFrontmatterMultiline />}
        />
        <Route
          path="/howtos/editors/frontmatter/about"
          element={<HowtosEditorsFrontmatterAbout />}
        />
        <Route
          path="/reference/packages/react/hooks/usedesigntranslation"
          element={<ReferencePackagesReactHooksUsedesigntranslation />}
        />
        <Route
          path="/reference/packages/react/hooks/usestateobject"
          element={<ReferencePackagesReactHooksUsestateobject />}
        />
        <Route
          path="/reference/packages/react/hooks/usefilter"
          element={<ReferencePackagesReactHooksUsefilter />}
        />
        <Route
          path="/reference/packages/react/hooks/useselection"
          element={<ReferencePackagesReactHooksUseselection />}
        />
        <Route
          path="/reference/packages/react/hooks/usedesign"
          element={<ReferencePackagesReactHooksUsedesign />}
        />
        <Route
          path="/reference/packages/react/hooks/usebackend"
          element={<ReferencePackagesReactHooksUsebackend />}
        />
        <Route
          path="/reference/packages/react/hooks/usecontrol"
          element={<ReferencePackagesReactHooksUsecontrol />}
        />
        <Route
          path="/reference/packages/react/hooks/useaccount"
          element={<ReferencePackagesReactHooksUseaccount />}
        />
        <Route
          path="/reference/packages/react/context/modal"
          element={<ReferencePackagesReactContextModal />}
        />
        <Route
          path="/reference/packages/react/context/loadingstatus"
          element={<ReferencePackagesReactContextLoadingstatus />}
        />
        <Route
          path="/reference/packages/react/components/xray"
          element={<ReferencePackagesReactComponentsXray />}
        />
        <Route
          path="/reference/packages/react/components/yaml"
          element={<ReferencePackagesReactComponentsYaml />}
        />
        <Route
          path="/reference/packages/react/components/ux"
          element={<ReferencePackagesReactComponentsUx />}
        />
        <Route
          path="/reference/packages/react/components/uuid"
          element={<ReferencePackagesReactComponentsUuid />}
        />
        <Route
          path="/reference/packages/react/components/time"
          element={<ReferencePackagesReactComponentsTime />}
        />
        <Route
          path="/reference/packages/react/components/table"
          element={<ReferencePackagesReactComponentsTable />}
        />
        <Route
          path="/reference/packages/react/components/tab"
          element={<ReferencePackagesReactComponentsTab />}
        />
        <Route
          path="/reference/packages/react/components/stats"
          element={<ReferencePackagesReactComponentsStats />}
        />
        <Route
          path="/reference/packages/react/components/spinner"
          element={<ReferencePackagesReactComponentsSpinner />}
        />
        <Route
          path="/reference/packages/react/components/signup"
          element={<ReferencePackagesReactComponentsSignup />}
        />
        <Route
          path="/reference/packages/react/components/signin"
          element={<ReferencePackagesReactComponentsSignin />}
        />
        <Route
          path="/reference/packages/react/components/role"
          element={<ReferencePackagesReactComponentsRole />}
        />
        <Route
          path="/reference/packages/react/components/profile"
          element={<ReferencePackagesReactComponentsProfile />}
        />
        <Route
          path="/reference/packages/react/components/popout"
          element={<ReferencePackagesReactComponentsPopout />}
        />
        <Route
          path="/reference/packages/react/components/pattern"
          element={<ReferencePackagesReactComponentsPattern />}
        />
        <Route
          path="/reference/packages/react/components/patrons"
          element={<ReferencePackagesReactComponentsPatrons />}
        />
        <Route
          path="/reference/packages/react/components/number"
          element={<ReferencePackagesReactComponentsNumber />}
        />
        <Route
          path="/reference/packages/react/components/null"
          element={<ReferencePackagesReactComponentsNull />}
        />
        <Route
          path="/reference/packages/react/components/modal"
          element={<ReferencePackagesReactComponentsModal />}
        />
        <Route
          path="/reference/packages/react/components/newsletter"
          element={<ReferencePackagesReactComponentsNewsletter />}
        />
        <Route
          path="/reference/packages/react/components/mini"
          element={<ReferencePackagesReactComponentsMini />}
        />
        <Route
          path="/reference/packages/react/components/markdown"
          element={<ReferencePackagesReactComponentsMarkdown />}
        />
        <Route
          path="/reference/packages/react/components/logo"
          element={<ReferencePackagesReactComponentsLogo />}
        />
        <Route
          path="/reference/packages/react/components/link"
          element={<ReferencePackagesReactComponentsLink />}
        />
        <Route
          path="/reference/packages/react/components/linedrawing"
          element={<ReferencePackagesReactComponentsLinedrawing />}
        />
        <Route
          path="/reference/packages/react/components/layout"
          element={<ReferencePackagesReactComponentsLayout />}
        />
        <Route
          path="/reference/packages/react/components/keyval"
          element={<ReferencePackagesReactComponentsKeyval />}
        />
        <Route
          path="/reference/packages/react/components/json"
          element={<ReferencePackagesReactComponentsJson />}
        />
        <Route
          path="/reference/packages/react/components/input"
          element={<ReferencePackagesReactComponentsInput />}
        />
        <Route
          path="/reference/packages/react/components/icon"
          element={<ReferencePackagesReactComponentsIcon />}
        />
        <Route
          path="/reference/packages/react/components/highlight"
          element={<ReferencePackagesReactComponentsHighlight />}
        />
        <Route
          path="/reference/packages/react/components/heading"
          element={<ReferencePackagesReactComponentsHeading />}
        />
        <Route
          path="/reference/packages/react/components/editor"
          element={<ReferencePackagesReactComponentsEditor />}
        />
        <Route
          path="/reference/packages/react/components/echart"
          element={<ReferencePackagesReactComponentsEchart />}
        />
        <Route
          path="/reference/packages/react/components/docusaurus"
          element={<ReferencePackagesReactComponentsDocusaurus />}
        />
        <Route
          path="/reference/packages/react/components/diffviewer"
          element={<ReferencePackagesReactComponentsDiffviewer />}
        />
        <Route
          path="/reference/packages/react/components/curatedset"
          element={<ReferencePackagesReactComponentsCuratedset />}
        />
        <Route
          path="/reference/packages/react/components/control"
          element={<ReferencePackagesReactComponentsControl />}
        />
        <Route
          path="/reference/packages/react/components/collection"
          element={<ReferencePackagesReactComponentsCollection />}
        />
        <Route
          path="/reference/packages/react/components/button"
          element={<ReferencePackagesReactComponentsButton />}
        />
        <Route
          path="/reference/packages/react/components/breadcrumbs"
          element={<ReferencePackagesReactComponentsBreadcrumbs />}
        />
        <Route
          path="/reference/packages/react/components/admin"
          element={<ReferencePackagesReactComponentsAdmin />}
        />
        <Route
          path="/reference/packages/react/components/account"
          element={<ReferencePackagesReactComponentsAccount />}
        />
        <Route path="/reference/api/part/config/stack" element={<ReferenceApiPartConfigStack />} />
        <Route
          path="/reference/api/part/config/plugins"
          element={<ReferenceApiPartConfigPlugins />}
        />
        <Route path="/reference/api/part/config/name" element={<ReferenceApiPartConfigName />} />
        <Route
          path="/reference/api/part/config/options"
          element={<ReferenceApiPartConfigOptions />}
        />
        <Route path="/reference/api/part/config/hide" element={<ReferenceApiPartConfigHide />} />
        <Route
          path="/reference/api/part/config/dependencies"
          element={<ReferenceApiPartConfigDependencies />}
        />
        <Route
          path="/reference/api/part/config/measurements"
          element={<ReferenceApiPartConfigMeasurements />}
        />
        <Route
          path="/reference/api/part/config/options/pct"
          element={<ReferenceApiPartConfigOptionsPct />}
        />
        <Route
          path="/reference/api/part/config/options/list"
          element={<ReferenceApiPartConfigOptionsList />}
        />
        <Route
          path="/reference/api/part/config/options/deg"
          element={<ReferenceApiPartConfigOptionsDeg />}
        />
        <Route
          path="/reference/api/part/config/options/mm"
          element={<ReferenceApiPartConfigOptionsMm />}
        />
        <Route
          path="/reference/api/part/config/options/const"
          element={<ReferenceApiPartConfigOptionsConst />}
        />
        <Route
          path="/reference/api/part/config/options/extend"
          element={<ReferenceApiPartConfigOptionsExtend />}
        />
        <Route
          path="/reference/api/part/config/options/bool"
          element={<ReferenceApiPartConfigOptionsBool />}
        />
        <Route
          path="/reference/api/part/config/options/counter"
          element={<ReferenceApiPartConfigOptionsCounter />}
        />
        <Route
          path="/reference/api/part/config/options/pct/toabs"
          element={<ReferenceApiPartConfigOptionsPctToabs />}
        />
        <Route
          path="/reference/api/part/config/options/pct/fromabs"
          element={<ReferenceApiPartConfigOptionsPctFromabs />}
        />
        <Route
          path="/reference/api/part/config/options/pct/snap"
          element={<ReferenceApiPartConfigOptionsPctSnap />}
        />
      </Routes>
    </Suspense>
  )
}
