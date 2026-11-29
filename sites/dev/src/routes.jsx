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

/*
 * Helper to lazy-load page components
 */
const page = (loader) => lazy(loader)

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
const TutorialsGettingstartedwindows = page(
  () => import('pages/tutorials/getting-started-windows/index.mdx')
)
const TutorialsGettingstartedmac = page(
  () => import('pages/tutorials/getting-started-mac/index.mdx')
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
const ReferenceApiUtils = page(() => import('pages/reference/api/utils/index.mdx'))
const ReferenceApiStore = page(() => import('pages/reference/api/store/index.mdx'))
const ReferenceApiStack = page(() => import('pages/reference/api/stack/index.mdx'))
const ReferenceApiSnippet = page(() => import('pages/reference/api/snippet/index.mdx'))
const ReferenceApiPoint = page(() => import('pages/reference/api/point/index.mdx'))
const ReferenceApiPattern = page(() => import('pages/reference/api/pattern/index.mdx'))
const ReferenceApiPart = page(() => import('pages/reference/api/part/index.mdx'))
const ReferenceApiDesign = page(() => import('pages/reference/api/design/index.mdx'))
const ReferenceApiPath = page(() => import('pages/reference/api/path/index.mdx'))
const ReferenceApiDefs = page(() => import('pages/reference/api/defs/index.mdx'))
const ReferenceApiAttributes = page(() => import('pages/reference/api/attributes/index.mdx'))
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
const TutorialsPatterndesignPart3I18n = page(
  () => import('pages/tutorials/pattern-design/part3/i18n/index.mdx')
)
const TutorialsPatterndesignPart3Flag = page(
  () => import('pages/tutorials/pattern-design/part3/flag/index.mdx')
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
const ReferenceApiSvgRender = page(() => import('pages/reference/api/svg/render/index.mdx'))
const ReferenceApiSvgStyle = page(() => import('pages/reference/api/svg/style/index.mdx'))
const ReferenceApiSvgPattern = page(() => import('pages/reference/api/svg/pattern/index.mdx'))
const ReferenceApiSvgDefs = page(() => import('pages/reference/api/svg/defs/index.mdx'))
const ReferenceApiSvgLayout = page(() => import('pages/reference/api/svg/layout/index.mdx'))
const ReferenceApiSvgAttributes = page(() => import('pages/reference/api/svg/attributes/index.mdx'))
const ReferenceApiSvgAsrenderprops = page(
  () => import('pages/reference/api/svg/asrenderprops/index.mdx')
)
const ReferenceApiUtilsUnits = page(() => import('pages/reference/api/utils/units/index.mdx'))
const ReferenceApiUtilsStretchtoscale = page(
  () => import('pages/reference/api/utils/stretchtoscale/index.mdx')
)
const ReferenceApiUtilsSplitcurve = page(
  () => import('pages/reference/api/utils/splitcurve/index.mdx')
)
const ReferenceApiUtilsRound = page(() => import('pages/reference/api/utils/round/index.mdx'))
const ReferenceApiUtilsRad2deg = page(() => import('pages/reference/api/utils/rad2deg/index.mdx'))
const ReferenceApiUtilsProjectpointontoline = page(
  () => import('pages/reference/api/utils/projectpointontoline/index.mdx')
)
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
const ReferenceApiUtilsCurveedge = page(
  () => import('pages/reference/api/utils/curveedge/index.mdx')
)
const ReferenceApiUtilsCombinetransforms = page(
  () => import('pages/reference/api/utils/combinetransforms/index.mdx')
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
const ReferenceApiStoreUnset = page(() => import('pages/reference/api/store/unset/index.mdx'))
const ReferenceApiStoreSetifunset = page(
  () => import('pages/reference/api/store/setifunset/index.mdx')
)
const ReferenceApiStoreSet = page(() => import('pages/reference/api/store/set/index.mdx'))
const ReferenceApiStorePush = page(() => import('pages/reference/api/store/push/index.mdx'))
const ReferenceApiStoreLogs = page(() => import('pages/reference/api/store/logs/index.mdx'))
const ReferenceApiStoreGet = page(() => import('pages/reference/api/store/get/index.mdx'))
const ReferenceApiStoreExtend = page(() => import('pages/reference/api/store/extend/index.mdx'))
const ReferenceApiStackHome = page(() => import('pages/reference/api/stack/home/index.mdx'))
const ReferenceApiStackGetpartnames = page(
  () => import('pages/reference/api/stack/getpartnames/index.mdx')
)
const ReferenceApiStackGetpartlist = page(
  () => import('pages/reference/api/stack/getpartlist/index.mdx')
)
const ReferenceApiStackGetanchor = page(
  () => import('pages/reference/api/stack/getanchor/index.mdx')
)
const ReferenceApiStackGeneratetransform = page(
  () => import('pages/reference/api/stack/generatetransform/index.mdx')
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
const ReferenceApiPointTranslate = page(
  () => import('pages/reference/api/point/translate/index.mdx')
)
const ReferenceApiPointSlope = page(() => import('pages/reference/api/point/slope/index.mdx'))
const ReferenceApiPointSitsroughlyon = page(
  () => import('pages/reference/api/point/sitsroughlyon/index.mdx')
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
const ReferenceApiPointDy = page(() => import('pages/reference/api/point/dy/index.mdx'))
const ReferenceApiPointDx = page(() => import('pages/reference/api/point/dx/index.mdx'))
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
const ReferenceApiPatternSamplemodels = page(
  () => import('pages/reference/api/pattern/samplemodels/index.mdx')
)
const ReferenceApiPatternSamplemeasurement = page(
  () => import('pages/reference/api/pattern/samplemeasurement/index.mdx')
)
const ReferenceApiPatternSample = page(() => import('pages/reference/api/pattern/sample/index.mdx'))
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
const ReferenceApiPartSethidden = page(() => import('pages/reference/api/part/sethidden/index.mdx'))
const ReferenceApiPartHide = page(() => import('pages/reference/api/part/hide/index.mdx'))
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
const ReferenceApiPathLength = page(() => import('pages/reference/api/path/length/index.mdx'))
const ReferenceApiPathJoin = page(() => import('pages/reference/api/path/join/index.mdx'))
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
const ReferenceApiPathBbox = page(() => import('pages/reference/api/path/bbox/index.mdx'))
const ReferenceApiPathAttr = page(() => import('pages/reference/api/path/attr/index.mdx'))
const ReferenceApiPathAsrenderprops = page(
  () => import('pages/reference/api/path/asrenderprops/index.mdx')
)
const ReferenceApiPathAspathstring = page(
  () => import('pages/reference/api/path/aspathstring/index.mdx')
)
const ReferenceApiPathAngleat = page(() => import('pages/reference/api/path/angleat/index.mdx'))
const ReferenceApiPathAddtext = page(() => import('pages/reference/api/path/addtext/index.mdx'))
const ReferenceApiPathAddclass = page(() => import('pages/reference/api/path/addclass/index.mdx'))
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
const ReferenceApiAttributesClone = page(
  () => import('pages/reference/api/attributes/clone/index.mdx')
)
const ReferenceApiAttributesAsrenderprops = page(
  () => import('pages/reference/api/attributes/asrenderprops/index.mdx')
)
const ReferenceApiAttributesAspropsifprefixis = page(
  () => import('pages/reference/api/attributes/aspropsifprefixis/index.mdx')
)
const ReferenceApiAttributesAdd = page(() => import('pages/reference/api/attributes/add/index.mdx'))
const HowtosEditorsFrontmatterStructure = page(
  () => import('pages/howtos/editors/frontmatter/structure/index.mdx')
)
const HowtosEditorsFrontmatterMultiline = page(
  () => import('pages/howtos/editors/frontmatter/multi-line/index.mdx')
)
const HowtosEditorsFrontmatterLists = page(
  () => import('pages/howtos/editors/frontmatter/lists/index.mdx')
)
const HowtosEditorsFrontmatterAbout = page(
  () => import('pages/howtos/editors/frontmatter/about/index.mdx')
)
const ReferencePackagesReactHooksUsestateobject = page(
  () => import('pages/reference/packages/react/hooks/usestateobject/index.mdx')
)
const ReferencePackagesReactHooksUseselection = page(
  () => import('pages/reference/packages/react/hooks/useselection/index.mdx')
)
const ReferencePackagesReactHooksUsefilter = page(
  () => import('pages/reference/packages/react/hooks/usefilter/index.mdx')
)
const ReferencePackagesReactHooksUsedesigntranslation = page(
  () => import('pages/reference/packages/react/hooks/usedesigntranslation/index.mdx')
)
const ReferencePackagesReactHooksUsedesign = page(
  () => import('pages/reference/packages/react/hooks/usedesign/index.mdx')
)
const ReferencePackagesReactHooksUsecontrol = page(
  () => import('pages/reference/packages/react/hooks/usecontrol/index.mdx')
)
const ReferencePackagesReactHooksUsebackend = page(
  () => import('pages/reference/packages/react/hooks/usebackend/index.mdx')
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
const ReferencePackagesReactComponentsYaml = page(
  () => import('pages/reference/packages/react/components/yaml/index.mdx')
)
const ReferencePackagesReactComponentsXray = page(
  () => import('pages/reference/packages/react/components/xray/index.mdx')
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
const ReferencePackagesReactComponentsNewsletter = page(
  () => import('pages/reference/packages/react/components/newsletter/index.mdx')
)
const ReferencePackagesReactComponentsModal = page(
  () => import('pages/reference/packages/react/components/modal/index.mdx')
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
const ReferenceApiPartConfigName = page(
  () => import('pages/reference/api/part/config/name/index.mdx')
)
const ReferenceApiPartConfigStack = page(
  () => import('pages/reference/api/part/config/stack/index.mdx')
)
const ReferenceApiPartConfigOptions = page(
  () => import('pages/reference/api/part/config/options/index.mdx')
)
const ReferenceApiPartConfigPlugins = page(
  () => import('pages/reference/api/part/config/plugins/index.mdx')
)
const ReferenceApiPartConfigMeasurements = page(
  () => import('pages/reference/api/part/config/measurements/index.mdx')
)
const ReferenceApiPartConfigHide = page(
  () => import('pages/reference/api/part/config/hide/index.mdx')
)
const ReferenceApiPartConfigDependencies = page(
  () => import('pages/reference/api/part/config/dependencies/index.mdx')
)
const ReferenceApiPartConfigOptionsPct = page(
  () => import('pages/reference/api/part/config/options/pct/index.mdx')
)
const ReferenceApiPartConfigOptionsMm = page(
  () => import('pages/reference/api/part/config/options/mm/index.mdx')
)
const ReferenceApiPartConfigOptionsDeg = page(
  () => import('pages/reference/api/part/config/options/deg/index.mdx')
)
const ReferenceApiPartConfigOptionsCounter = page(
  () => import('pages/reference/api/part/config/options/counter/index.mdx')
)
const ReferenceApiPartConfigOptionsExtend = page(
  () => import('pages/reference/api/part/config/options/extend/index.mdx')
)
const ReferenceApiPartConfigOptionsBool = page(
  () => import('pages/reference/api/part/config/options/bool/index.mdx')
)
const ReferenceApiPartConfigOptionsConst = page(
  () => import('pages/reference/api/part/config/options/const/index.mdx')
)
const ReferenceApiPartConfigOptionsList = page(
  () => import('pages/reference/api/part/config/options/list/index.mdx')
)
const ReferenceApiPartConfigOptionsPctToabs = page(
  () => import('pages/reference/api/part/config/options/pct/toabs/index.mdx')
)
const ReferenceApiPartConfigOptionsPctSnap = page(
  () => import('pages/reference/api/part/config/options/pct/snap/index.mdx')
)
const ReferenceApiPartConfigOptionsPctFromabs = page(
  () => import('pages/reference/api/part/config/options/pct/fromabs/index.mdx')
)

// Auto-generated Routes
export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        {/* Home page */}
        <Route path="/" element={<HomePage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route
          path="/tutorials"
          element={
            <PageWrapper title={`Tutorials`}>
              <MdxWrapper prose={true}>
                <Tutorials />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference"
          element={
            <PageWrapper title={`Reference`}>
              <MdxWrapper prose={true}>
                <Reference />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides"
          element={
            <PageWrapper title={`Guides`}>
              <MdxWrapper prose={true}>
                <Guides />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos"
          element={
            <PageWrapper title={`Howtos`}>
              <MdxWrapper prose={true}>
                <Howtos />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design"
          element={
            <PageWrapper title={`Pattern design tutorial`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesign />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/git"
          element={
            <PageWrapper title={`Git Tutorial`}>
              <MdxWrapper prose={true}>
                <TutorialsGit />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-windows"
          element={
            <PageWrapper title={`Getting started on Windows`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedwindows />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-mac"
          element={
            <PageWrapper title={`Getting started on Mac`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedmac />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-linux"
          element={
            <PageWrapper title={`Getting started on Linux`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedlinux />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods"
          element={
            <PageWrapper title={`Store Methods`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethods />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets"
          element={
            <PageWrapper title={`Snippets`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippets />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings"
          element={
            <PageWrapper title={`Settings`}>
              <MdxWrapper prose={true}>
                <ReferenceSettings />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins"
          element={
            <PageWrapper title={`Plugins`}>
              <MdxWrapper prose={true}>
                <ReferencePlugins />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages"
          element={
            <PageWrapper title={`Packages`}>
              <MdxWrapper prose={true}>
                <ReferencePackages />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/measurements"
          element={
            <PageWrapper title={`Measurements`}>
              <MdxWrapper prose={true}>
                <ReferenceMeasurements />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros"
          element={
            <PageWrapper title={`Macros`}>
              <MdxWrapper prose={true}>
                <ReferenceMacros />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks"
          element={
            <PageWrapper title={`Lifecycle hooks`}>
              <MdxWrapper prose={true}>
                <ReferenceHooks />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/css"
          element={
            <PageWrapper title={`CSS Classes`}>
              <MdxWrapper prose={true}>
                <ReferenceCss />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/backend"
          element={
            <PageWrapper title={`Backend REST API`}>
              <MdxWrapper prose={true}>
                <ReferenceBackend />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api"
          element={
            <PageWrapper title={`Core API`}>
              <MdxWrapper prose={true}>
                <ReferenceApi />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/prerequisites"
          element={
            <PageWrapper title={`Before you start`}>
              <MdxWrapper prose={true}>
                <GuidesPrerequisites />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/plugins"
          element={
            <PageWrapper title={`Plugin guide`}>
              <MdxWrapper prose={true}>
                <GuidesPlugins />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/faq"
          element={
            <PageWrapper title={`Frequently Asked Questions (FAQ)`}>
              <MdxWrapper prose={true}>
                <GuidesFaq />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs"
          element={
            <PageWrapper title={`Design guide`}>
              <MdxWrapper prose={true}>
                <GuidesDesigns />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/code-of-conduct"
          element={
            <PageWrapper title={`Code of Conduct`}>
              <MdxWrapper prose={true}>
                <GuidesCodeofconduct />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/best-practices"
          element={
            <PageWrapper title={`Pattern design best practices`}>
              <MdxWrapper prose={true}>
                <GuidesBestpractices />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/help"
          element={
            <PageWrapper title={`Where to get help`}>
              <MdxWrapper prose={true}>
                <HowtosHelp />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/git"
          element={
            <PageWrapper title={`Common git challenges`}>
              <MdxWrapper prose={true}>
                <HowtosGit />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/environments"
          element={
            <PageWrapper title={`FreeSewing in different environments`}>
              <MdxWrapper prose={true}>
                <HowtosEnvironments />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors"
          element={
            <PageWrapper title={`Common tasks for editors`}>
              <MdxWrapper prose={true}>
                <HowtosEditors />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/design"
          element={
            <PageWrapper title={`Common design challenges`}>
              <MdxWrapper prose={true}>
                <HowtosDesign />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code"
          element={
            <PageWrapper title={`Common code challenges`}>
              <MdxWrapper prose={true}>
                <HowtosCode />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3"
          element={
            <PageWrapper title={`Part 3: Beyond the basics`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3 />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2"
          element={
            <PageWrapper title={`Part 2: Parametric design`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2 />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part1"
          element={
            <PageWrapper title={`Part 1: Prerequisites`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart1 />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/git/video"
          element={
            <PageWrapper title={`Git training - Video Series`}>
              <MdxWrapper prose={true}>
                <TutorialsGitVideo />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/git/audio"
          element={
            <PageWrapper title={`Git training - Audiobook`}>
              <MdxWrapper prose={true}>
                <TutorialsGitAudio />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-mac/node-versions"
          element={
            <PageWrapper title={`Using a different Node.js version`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedmacNodeversions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-mac/installing-xcode"
          element={
            <PageWrapper title={`Installing the Xcode command line tools`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedmacInstallingxcode />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-mac/installing-nvm"
          element={
            <PageWrapper title={`Installing nvm`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedmacInstallingnvm />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-mac/installing-node"
          element={
            <PageWrapper title={`Installing Node.js`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedmacInstallingnode />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-mac/dev-start"
          element={
            <PageWrapper title={`Start the development environment`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedmacDevstart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-mac/dev-setup"
          element={
            <PageWrapper title={`Setting up the FreeSewing development environment`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedmacDevsetup />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-linux/node-versions"
          element={
            <PageWrapper title={`Using a different Node.js version`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedlinuxNodeversions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-linux/installing-nvm"
          element={
            <PageWrapper title={`Installing nvm`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedlinuxInstallingnvm />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-linux/installing-node"
          element={
            <PageWrapper title={`Installing Node.js`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedlinuxInstallingnode />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-linux/dev-start"
          element={
            <PageWrapper title={`Start the development environment`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedlinuxDevstart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/getting-started-linux/dev-setup"
          element={
            <PageWrapper title={`Setting up the FreeSewing development environment`}>
              <MdxWrapper prose={true}>
                <TutorialsGettingstartedlinuxDevsetup />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/unflag.warn"
          element={
            <PageWrapper title={`unflag.warn()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsUnflag_warn />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/unflag.tip"
          element={
            <PageWrapper title={`unflag.tip()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsUnflag_tip />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/unflag.preset"
          element={
            <PageWrapper title={`unflag.preset()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsUnflag_preset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/unflag.note"
          element={
            <PageWrapper title={`unflag.note()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsUnflag_note />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/unflag.info"
          element={
            <PageWrapper title={`unflag.info()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsUnflag_info />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/unflag.fixme"
          element={
            <PageWrapper title={`unflag.fixme()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsUnflag_fixme />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/unflag.error"
          element={
            <PageWrapper title={`unflag.error()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsUnflag_error />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/storemacroids"
          element={
            <PageWrapper title={`storeMacroIds()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsStoremacroids />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/removemacronodes"
          element={
            <PageWrapper title={`removeMacroNodes()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsRemovemacronodes />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/pack"
          element={
            <PageWrapper title={`pack()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsPack />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/log.warn"
          element={
            <PageWrapper title={`log.warn()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsLog_warn />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/log.info"
          element={
            <PageWrapper title={`log.info()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsLog_info />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/log.error"
          element={
            <PageWrapper title={`log.error()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsLog_error />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/log.debug"
          element={
            <PageWrapper title={`log.debug()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsLog_debug />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/getmacroids"
          element={
            <PageWrapper title={`getMacroIds()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsGetmacroids />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/generatemacroids"
          element={
            <PageWrapper title={`generateMacroIds()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsGeneratemacroids />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/flag.warn"
          element={
            <PageWrapper title={`flag.warn()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsFlag_warn />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/flag.tip"
          element={
            <PageWrapper title={`flag.tip()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsFlag_tip />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/flag.preset"
          element={
            <PageWrapper title={`flag.preset()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsFlag_preset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/flag.note"
          element={
            <PageWrapper title={`flag.note()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsFlag_note />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/flag.info"
          element={
            <PageWrapper title={`flag.info()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsFlag_info />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/flag.fixme"
          element={
            <PageWrapper title={`flag.fixme()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsFlag_fixme />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/flag.error"
          element={
            <PageWrapper title={`flag.error()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsFlag_error />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.setgrain"
          element={
            <PageWrapper title={`cutlist.setGrain()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_setgrain />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.setcutonfold"
          element={
            <PageWrapper title={`cutlist.setCutOnFold()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_setcutonfold />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.setcut"
          element={
            <PageWrapper title={`cutlist.setCut()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_setcut />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.removegrain"
          element={
            <PageWrapper title={`cutlist.removeGrain()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_removegrain />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.removecutonfold"
          element={
            <PageWrapper title={`cutlist.removeCutOnFold()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_removecutonfold />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.removecut"
          element={
            <PageWrapper title={`cutlist.removeCut()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_removecut />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.getgrainorigin"
          element={
            <PageWrapper title={`cutlist.getGrainOrigin()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_getgrainorigin />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.getcutfabrics"
          element={
            <PageWrapper title={`cutlist.getCutFabrics()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_getcutfabrics />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/store-methods/cutlist.addcut"
          element={
            <PageWrapper title={`cutlist.addCut()`}>
              <MdxWrapper prose={true}>
                <ReferenceStoremethodsCutlist_addcut />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/snap-stud"
          element={
            <PageWrapper title={`snap-stud`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsSnapstud />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/snap-socket"
          element={
            <PageWrapper title={`snap-socket`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsSnapsocket />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/notch"
          element={
            <PageWrapper title={`notch`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsNotch />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/logo"
          element={
            <PageWrapper title={`logo`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsLogo />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/eyelet"
          element={
            <PageWrapper title={`eyelet`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsEyelet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/buttonhole-start"
          element={
            <PageWrapper title={`buttonhole-start`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsButtonholestart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/buttonhole-end"
          element={
            <PageWrapper title={`buttonhole-end`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsButtonholeend />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/buttonhole"
          element={
            <PageWrapper title={`buttonhole`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsButtonhole />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/button"
          element={
            <PageWrapper title={`button`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsButton />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/snippets/bnotch"
          element={
            <PageWrapper title={`bnotch`}>
              <MdxWrapper prose={true}>
                <ReferenceSnippetsBnotch />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/units"
          element={
            <PageWrapper title={`units`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsUnits />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/stackprefix"
          element={
            <PageWrapper title={`stackPrefix`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsStackprefix />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/scale"
          element={
            <PageWrapper title={`scale`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsScale />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/sample"
          element={
            <PageWrapper title={`sample`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsSample />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/sa"
          element={
            <PageWrapper title={`sa`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsSa />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/paperless"
          element={
            <PageWrapper title={`paperless`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsPaperless />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/options"
          element={
            <PageWrapper title={`options`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsOptions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/only"
          element={
            <PageWrapper title={`only`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsOnly />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/measurements"
          element={
            <PageWrapper title={`measurements`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsMeasurements />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/margin"
          element={
            <PageWrapper title={`margin`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsMargin />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/locale"
          element={
            <PageWrapper title={`locale`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsLocale />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/layout"
          element={
            <PageWrapper title={`layout`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsLayout />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/idprefix"
          element={
            <PageWrapper title={`idPrefix`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsIdprefix />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/expand"
          element={
            <PageWrapper title={`expand`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsExpand />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/embed"
          element={
            <PageWrapper title={`embed`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsEmbed />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/complete"
          element={
            <PageWrapper title={`complete`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsComplete />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/settings/absoluteoptions"
          element={
            <PageWrapper title={`absoluteOptions`}>
              <MdxWrapper prose={true}>
                <ReferenceSettingsAbsoluteoptions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/versionfree-svg"
          element={
            <PageWrapper title={`plugin-versionfree-svg`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsVersionfreesvg />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/transform"
          element={
            <PageWrapper title={`plugin-transform`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsTransform />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/timing"
          element={
            <PageWrapper title={`plugin-timing`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsTiming />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/theme"
          element={
            <PageWrapper title={`plugin-theme`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsTheme />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/svgattr"
          element={
            <PageWrapper title={`plugin-svgattr`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsSvgattr />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/sprinkle"
          element={
            <PageWrapper title={`plugin-sprinkle`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsSprinkle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/round"
          element={
            <PageWrapper title={`plugin-round`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsRound />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/ringsector"
          element={
            <PageWrapper title={`plugin-ringsector`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsRingsector />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/path-utils"
          element={
            <PageWrapper title={`plugin-path-utils`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsPathutils />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/mirror"
          element={
            <PageWrapper title={`plugin-mirror`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsMirror />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/measurements"
          element={
            <PageWrapper title={`plugin-measurements`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsMeasurements />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/i18n"
          element={
            <PageWrapper title={`plugin-i18n`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsI18n />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/gore"
          element={
            <PageWrapper title={`plugin-gore`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsGore />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/flip"
          element={
            <PageWrapper title={`plugin-flip`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsFlip />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/core"
          element={
            <PageWrapper title={`core-plugins`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsCore />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/bust"
          element={
            <PageWrapper title={`plugin-bust`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsBust />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/bin-pack"
          element={
            <PageWrapper title={`plugin-bin-pack`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsBinpack />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/plugins/annotations"
          element={
            <PageWrapper title={`plugin-annotations`}>
              <MdxWrapper prose={true}>
                <ReferencePluginsAnnotations />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/utils"
          element={
            <PageWrapper title={`@freesewing/utils`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesUtils />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/studio"
          element={
            <PageWrapper title={`@freesewing/studio`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesStudio />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/snapseries"
          element={
            <PageWrapper title={`@freesewing/snapseries`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesSnapseries />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react"
          element={
            <PageWrapper title={`@freesewing/react`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReact />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/prettier-config"
          element={
            <PageWrapper title={`@freesewing/prettier-config`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesPrettierconfig />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/models"
          element={
            <PageWrapper title={`@freesewing/models`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesModels />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/i18n"
          element={
            <PageWrapper title={`@freesewing/i18n`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesI18n />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/core"
          element={
            <PageWrapper title={`@freesewing/core`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesCore />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/config"
          element={
            <PageWrapper title={`@freesewing/config`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesConfig />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/collection"
          element={
            <PageWrapper title={`@freesewing/collection`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesCollection />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/vd"
          element={
            <PageWrapper title={`vd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosVd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/transform"
          element={
            <PageWrapper title={`transform`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosTransform />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/title"
          element={
            <PageWrapper title={`title`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosTitle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/sprinkle"
          element={
            <PageWrapper title={`sprinkle`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosSprinkle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/sewtogether"
          element={
            <PageWrapper title={`sewTogether`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosSewtogether />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/scalebox"
          element={
            <PageWrapper title={`scalebox`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosScalebox />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/sa"
          element={
            <PageWrapper title={`sa`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosSa />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/round"
          element={
            <PageWrapper title={`round`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRound />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmvd"
          element={
            <PageWrapper title={`rmVd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmvd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmtitle"
          element={
            <PageWrapper title={`rmTitle`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmtitle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmsewtogether"
          element={
            <PageWrapper title={`rmSewTogether`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmsewtogether />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmscalebox"
          element={
            <PageWrapper title={`rmScaleBox`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmscalebox />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmringsector"
          element={
            <PageWrapper title={`rmRingSector`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmringsector />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmpleat"
          element={
            <PageWrapper title={`rmPleat`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmpleat />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmpd"
          element={
            <PageWrapper title={`rmPd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmpd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmminiscale"
          element={
            <PageWrapper title={`rmMiniScale`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmminiscale />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmld"
          element={
            <PageWrapper title={`rmLd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmld />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmhd"
          element={
            <PageWrapper title={`rmHd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmhd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmgrainline"
          element={
            <PageWrapper title={`rmGrainline`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmgrainline />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmcutonfold"
          element={
            <PageWrapper title={`rmCutOnFold`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmcutonfold />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmcrossbox"
          element={
            <PageWrapper title={`rmCrossBox`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmcrossbox />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmbartackfractionalong"
          element={
            <PageWrapper title={`rmBartackFractionAlong`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmbartackfractionalong />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmbartackalong"
          element={
            <PageWrapper title={`rmBartackAlong`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmbartackalong />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmbartack"
          element={
            <PageWrapper title={`rmBartack`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmbartack />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmbannerbox"
          element={
            <PageWrapper title={`rmBannerBox`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmbannerbox />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmbanner"
          element={
            <PageWrapper title={`rmBanner`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmbanner />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmavd"
          element={
            <PageWrapper title={`rmaVd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmavd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmapd"
          element={
            <PageWrapper title={`rmaPd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmapd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmald"
          element={
            <PageWrapper title={`rmaLd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmald />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmahd"
          element={
            <PageWrapper title={`rmaHd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmahd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/rmad"
          element={
            <PageWrapper title={`rmaD`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRmad />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/ringsector"
          element={
            <PageWrapper title={`ringSector`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosRingsector />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/pleat"
          element={
            <PageWrapper title={`pleat`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosPleat />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/pd"
          element={
            <PageWrapper title={`pd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosPd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/offset"
          element={
            <PageWrapper title={`offset`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosOffset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/mirror"
          element={
            <PageWrapper title={`mirror`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosMirror />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/miniscale"
          element={
            <PageWrapper title={`miniScale`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosMiniscale />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/ld"
          element={
            <PageWrapper title={`ld`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosLd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/join"
          element={
            <PageWrapper title={`join`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosJoin />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/hem"
          element={
            <PageWrapper title={`hem`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosHem />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/hd"
          element={
            <PageWrapper title={`hd`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosHd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/grainline"
          element={
            <PageWrapper title={`grainline`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosGrainline />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/gore"
          element={
            <PageWrapper title={`gore`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosGore />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/flip"
          element={
            <PageWrapper title={`flip`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosFlip />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/cutonfold"
          element={
            <PageWrapper title={`cutOnFold`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosCutonfold />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/crossbox"
          element={
            <PageWrapper title={`crossBox`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosCrossbox />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/bartackfractionalong"
          element={
            <PageWrapper title={`bartackFractionAlong`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosBartackfractionalong />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/bartackalong"
          element={
            <PageWrapper title={`bartackAlong`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosBartackalong />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/bartack"
          element={
            <PageWrapper title={`bartack`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosBartack />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/bannerbox"
          element={
            <PageWrapper title={`bannerBox`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosBannerbox />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/macros/banner"
          element={
            <PageWrapper title={`banner`}>
              <MdxWrapper prose={true}>
                <ReferenceMacrosBanner />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/presetdraft"
          element={
            <PageWrapper title={`preSetDraft`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPresetdraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/presample"
          element={
            <PageWrapper title={`preSample`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPresample />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/prerender"
          element={
            <PageWrapper title={`preRender`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPrerender />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/prepartdraft"
          element={
            <PageWrapper title={`prePartDraft`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPrepartdraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/prelayout"
          element={
            <PageWrapper title={`preLayout`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPrelayout />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/preinit"
          element={
            <PageWrapper title={`preInit`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPreinit />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/predraft"
          element={
            <PageWrapper title={`preDraft`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPredraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/postsetdraft"
          element={
            <PageWrapper title={`postSetDraft`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPostsetdraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/postsample"
          element={
            <PageWrapper title={`postSample`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPostsample />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/postrender"
          element={
            <PageWrapper title={`postRender`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPostrender />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/postpartdraft"
          element={
            <PageWrapper title={`postPartDraft`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPostpartdraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/postlayout"
          element={
            <PageWrapper title={`postLayout`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPostlayout />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/postinit"
          element={
            <PageWrapper title={`postInit`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPostinit />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/postdraft"
          element={
            <PageWrapper title={`postDraft`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksPostdraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/hooks/inserttext"
          element={
            <PageWrapper title={`insertText`}>
              <MdxWrapper prose={true}>
                <ReferenceHooksInserttext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg"
          element={
            <PageWrapper title={`Svg`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvg />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils"
          element={
            <PageWrapper title={`utils`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtils />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store"
          element={
            <PageWrapper title={`Store`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStore />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack"
          element={
            <PageWrapper title={`Stack`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStack />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/snippet"
          element={
            <PageWrapper title={`Snippet`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSnippet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point"
          element={
            <PageWrapper title={`Point`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPoint />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern"
          element={
            <PageWrapper title={`Pattern`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPattern />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part"
          element={
            <PageWrapper title={`Part`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/design"
          element={
            <PageWrapper title={`Design`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDesign />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path"
          element={
            <PageWrapper title={`Path`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPath />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs"
          element={
            <PageWrapper title={`Defs`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes"
          element={
            <PageWrapper title={`Attributes`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributes />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/faq/is-copying-ok"
          element={
            <PageWrapper title={`Can I copy an existing design?`}>
              <MdxWrapper prose={true}>
                <GuidesFaqIscopyingok />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/store"
          element={
            <PageWrapper title={`Store`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsStore />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/stacks"
          element={
            <PageWrapper title={`Stacks`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsStacks />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/snippets"
          element={
            <PageWrapper title={`Snippets`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsSnippets />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/sets"
          element={
            <PageWrapper title={`Sets`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsSets />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/points"
          element={
            <PageWrapper title={`Points`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsPoints />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/pattern"
          element={
            <PageWrapper title={`Pattern`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsPattern />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/paths"
          element={
            <PageWrapper title={`Paths`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsPaths />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/guides/designs/parts"
          element={
            <PageWrapper title={`Parts`}>
              <MdxWrapper prose={true}>
                <GuidesDesignsParts />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/git/save-often"
          element={
            <PageWrapper title={`Save often, then rewrite history like a boss`}>
              <MdxWrapper prose={true}>
                <HowtosGitSaveoften />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/git/editing-content-on-github"
          element={
            <PageWrapper title={`Editing FreeSewing content on GitHub`}>
              <MdxWrapper prose={true}>
                <HowtosGitEditingcontentongithub />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/git/ammend"
          element={
            <PageWrapper title={`Change your commit message for the most recent commit`}>
              <MdxWrapper prose={true}>
                <HowtosGitAmmend />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/environments/nodejs"
          element={
            <PageWrapper title={`FreeSewing in Node.js`}>
              <MdxWrapper prose={true}>
                <HowtosEnvironmentsNodejs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/environments/browser"
          element={
            <PageWrapper title={`FreeSewing in the browser`}>
              <MdxWrapper prose={true}>
                <HowtosEnvironmentsBrowser />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors/showcase"
          element={
            <PageWrapper title={`Adding a showcase on freesewing.org`}>
              <MdxWrapper prose={true}>
                <HowtosEditorsShowcase />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors/frontmatter"
          element={
            <PageWrapper title={`Working with Frontmatter`}>
              <MdxWrapper prose={true}>
                <HowtosEditorsFrontmatter />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors/blogpost"
          element={
            <PageWrapper title={`Adding a blog post`}>
              <MdxWrapper prose={true}>
                <HowtosEditorsBlogpost />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/design/trace"
          element={
            <PageWrapper title={`Trace an existing pattern`}>
              <MdxWrapper prose={true}>
                <HowtosDesignTrace />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/design/sprinkle-snippets"
          element={
            <PageWrapper title={`Add several of the same snippets with the sprinkle macro`}>
              <MdxWrapper prose={true}>
                <HowtosDesignSprinklesnippets />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/design/slash-spread"
          element={
            <PageWrapper title={`Slash and spread`}>
              <MdxWrapper prose={true}>
                <HowtosDesignSlashspread />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/design/seam-allowance"
          element={
            <PageWrapper title={`Add seam allowance and/or hem allowance`}>
              <MdxWrapper prose={true}>
                <HowtosDesignSeamallowance />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/design/fit-sleeve"
          element={
            <PageWrapper title={`Adapt the sleevecap length to fit the armhole`}>
              <MdxWrapper prose={true}>
                <HowtosDesignFitsleeve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/design/cutlist"
          element={
            <PageWrapper title={`Include Cutting Instructions`}>
              <MdxWrapper prose={true}>
                <HowtosDesignCutlist />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/text-whitespace"
          element={
            <PageWrapper title={`Handling whitespace in text`}>
              <MdxWrapper prose={true}>
                <HowtosCodeTextwhitespace />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/storing-path-length"
          element={
            <PageWrapper title={`Storing the seam length to use in another part`}>
              <MdxWrapper prose={true}>
                <HowtosCodeStoringpathlength />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/store"
          element={
            <PageWrapper title={`Sharing data between parts`}>
              <MdxWrapper prose={true}>
                <HowtosCodeStore />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/shared-dimensions"
          element={
            <PageWrapper title={`Share dimensions between pattern parts`}>
              <MdxWrapper prose={true}>
                <HowtosCodeShareddimensions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/macros"
          element={
            <PageWrapper title={`Using macros`}>
              <MdxWrapper prose={true}>
                <HowtosCodeMacros />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/hide-paths-show-text"
          element={
            <PageWrapper title={`Hide paths but still show text`}>
              <MdxWrapper prose={true}>
                <HowtosCodeHidepathsshowtext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/hide-paths"
          element={
            <PageWrapper title={`Hide or remove paths from an inherited part`}>
              <MdxWrapper prose={true}>
                <HowtosCodeHidepaths />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/from"
          element={
            <PageWrapper title={`Part inheritance`}>
              <MdxWrapper prose={true}>
                <HowtosCodeFrom />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/drawing-circles"
          element={
            <PageWrapper title={`Drawing circles`}>
              <MdxWrapper prose={true}>
                <HowtosCodeDrawingcircles />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/create-snippet"
          element={
            <PageWrapper title={`Creating a new snippet to be used in your design`}>
              <MdxWrapper prose={true}>
                <HowtosCodeCreatesnippet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/create-new-design"
          element={
            <PageWrapper title={`Creating a new design`}>
              <MdxWrapper prose={true}>
                <HowtosCodeCreatenewdesign />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/attributes"
          element={
            <PageWrapper title={`Using attributes`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAttributes />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/after"
          element={
            <PageWrapper title={`Part dependencies`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAfter />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/adding-text"
          element={
            <PageWrapper title={`Adding text`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAddingtext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/adding-snippets"
          element={
            <PageWrapper title={`Adding snippets`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAddingsnippets />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/adding-points"
          element={
            <PageWrapper title={`Adding points`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAddingpoints />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/adding-paths"
          element={
            <PageWrapper title={`Adding paths`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAddingpaths />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/adding-parts"
          element={
            <PageWrapper title={`Adding pattern parts`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAddingparts />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/accessing-options"
          element={
            <PageWrapper title={`Accessing options`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAccessingoptions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/code/accessing-measurements"
          element={
            <PageWrapper title={`Accessing measurements`}>
              <MdxWrapper prose={true}>
                <HowtosCodeAccessingmeasurements />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/tests"
          element={
            <PageWrapper title={`Testing your designs`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Tests />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/sa"
          element={
            <PageWrapper title={`Adding seam allowance`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Sa />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/paperless"
          element={
            <PageWrapper title={`Supporting paperless patterns`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Paperless />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/menu"
          element={
            <PageWrapper title={`Facilitating frontend integration`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Menu />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/i18n"
          element={
            <PageWrapper title={`Supporting translation`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3I18n />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/flag"
          element={
            <PageWrapper title={`How to communicate to the user`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Flag />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/expand"
          element={
            <PageWrapper title={`Saving space (and trees) with exand`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Expand />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/conclusion"
          element={
            <PageWrapper title={`Conclusion`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Conclusion />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/complete"
          element={
            <PageWrapper title={`Dealing with laser cutters`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Complete />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part3/annotations"
          element={
            <PageWrapper title={`Adding annotations`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart3Annotations />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/shaping-the-straps"
          element={
            <PageWrapper title={`Shaping the straps`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Shapingthestraps />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/rounding-the-corners"
          element={
            <PageWrapper title={`Rounding the corners`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Roundingthecorners />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/our-first-part"
          element={
            <PageWrapper title={`Creating a part`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Ourfirstpart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/our-first-design"
          element={
            <PageWrapper title={`Creating a new design`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Ourfirstdesign />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/fitting-the-neck-opening"
          element={
            <PageWrapper title={`Fitting the neck opening`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Fittingtheneckopening />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/drawing-the-straps"
          element={
            <PageWrapper title={`Drawing the straps`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Drawingthestraps />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/drawing-the-bib-outline"
          element={
            <PageWrapper title={`Drawing the bib outline`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Drawingthebiboutline />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/draft-method"
          element={
            <PageWrapper title={`A part's draft method`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Draftmethod />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/creating-the-closure"
          element={
            <PageWrapper title={`Creating the closure`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Creatingtheclosure />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/constructing-the-neck-opening"
          element={
            <PageWrapper title={`Constructing the neck opening`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Constructingtheneckopening />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/conclusion"
          element={
            <PageWrapper title={`Conclusion (of part 2)`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Conclusion />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/completing-the-neck-opening"
          element={
            <PageWrapper title={`Completing the neck opening`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Completingtheneckopening />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/avoiding-overlap"
          element={
            <PageWrapper title={`Avoiding overlap`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Avoidingoverlap />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/adding-options"
          element={
            <PageWrapper title={`Adding options`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Addingoptions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part2/adding-measurements"
          element={
            <PageWrapper title={`Adding measurements`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart2Addingmeasurements />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part1/structure"
          element={
            <PageWrapper title={`Folder structure`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart1Structure />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part1/sde"
          element={
            <PageWrapper title={`The FreeSewing development environment`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart1Sde />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part1/nodejs"
          element={
            <PageWrapper title={`Installing NodeJS`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart1Nodejs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/tutorials/pattern-design/part1/new-design"
          element={
            <PageWrapper title={`Setting up the FreeSewing development environment`}>
              <MdxWrapper prose={true}>
                <TutorialsPatterndesignPart1Newdesign />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks"
          element={
            <PageWrapper title={`React Hooks`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooks />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/context"
          element={
            <PageWrapper title={`React Context`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactContext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components"
          element={
            <PageWrapper title={`React Components`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponents />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg/render"
          element={
            <PageWrapper title={`Svg.render()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvgRender />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg/style"
          element={
            <PageWrapper title={`Svg.style`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvgStyle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg/pattern"
          element={
            <PageWrapper title={`Svg.pattern`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvgPattern />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg/defs"
          element={
            <PageWrapper title={`Svg.defs`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvgDefs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg/layout"
          element={
            <PageWrapper title={`Svg.layout`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvgLayout />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg/attributes"
          element={
            <PageWrapper title={`Svg.attributes`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvgAttributes />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/svg/asrenderprops"
          element={
            <PageWrapper title={`Svg.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSvgAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/units"
          element={
            <PageWrapper title={`utils.units()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsUnits />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/stretchtoscale"
          element={
            <PageWrapper title={`utils.stretchToScale()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsStretchtoscale />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/splitcurve"
          element={
            <PageWrapper title={`utils.splitCurve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsSplitcurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/round"
          element={
            <PageWrapper title={`utils.round()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsRound />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/rad2deg"
          element={
            <PageWrapper title={`utils.rad2deg()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsRad2deg />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/projectpointontoline"
          element={
            <PageWrapper title={`utils.projectPointOntoLine()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsProjectpointontoline />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/projectpointontocurve"
          element={
            <PageWrapper title={`utils.projectPointOntoCurve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsProjectpointontocurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/pointonline"
          element={
            <PageWrapper title={`utils.pointOnLine()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsPointonline />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/pointoncurve"
          element={
            <PageWrapper title={`utils.pointOnCurve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsPointoncurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/pointonbeam"
          element={
            <PageWrapper title={`utils.pointOnBeam()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsPointonbeam />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/pctbasedonsa"
          element={
            <PageWrapper title={`utils.pctBasedOnSa()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsPctbasedonsa />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/pctbasedon"
          element={
            <PageWrapper title={`utils.pctBasedOn()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsPctbasedon />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/mergeoptions"
          element={
            <PageWrapper title={`utils.mergeOptions()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsMergeoptions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/mergei18n"
          element={
            <PageWrapper title={`utils.mergeI18n()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsMergei18n />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/linesintersect"
          element={
            <PageWrapper title={`utils.linesIntersect()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsLinesintersect />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/lineintersectscurve"
          element={
            <PageWrapper title={`utils.lineIntersectsCurve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsLineintersectscurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/lineintersectscircle"
          element={
            <PageWrapper title={`utils.lineIntersectsCircle()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsLineintersectscircle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/hidepresets"
          element={
            <PageWrapper title={`utils.hidePresets`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsHidepresets />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/goldenratio"
          element={
            <PageWrapper title={`utils.goldenRatio`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsGoldenratio />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/gettransformedbounds"
          element={
            <PageWrapper title={`utils.getTransformedBounds()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsGettransformedbounds />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/generatestacktransform"
          element={
            <PageWrapper title={`utils.generateStackTransform()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsGeneratestacktransform />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/deg2rad"
          element={
            <PageWrapper title={`utils.deg2rad()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsDeg2rad />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/curvesintersect"
          element={
            <PageWrapper title={`utils.curvesIntersect()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCurvesintersect />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/curveparameterfrompoint"
          element={
            <PageWrapper title={`utils.curveParameterFromPoint()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCurveparameterfrompoint />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/curveintersectsy"
          element={
            <PageWrapper title={`utils.curveIntersectsY()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCurveintersectsy />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/curveintersectsx"
          element={
            <PageWrapper title={`utils.curveIntersectsX()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCurveintersectsx />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/curveedge"
          element={
            <PageWrapper title={`utils.curveEdge()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCurveedge />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/combinetransforms"
          element={
            <PageWrapper title={`utils.combineTransform()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCombinetransforms />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/circlesintersect"
          element={
            <PageWrapper title={`utils.circlesIntersect()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCirclesintersect />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/cbqc"
          element={
            <PageWrapper title={`utils.cbqc`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCbqc />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/capitalize"
          element={
            <PageWrapper title={`utils.capitalize()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsCapitalize />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/beamsintersect"
          element={
            <PageWrapper title={`utils.beamsIntersect()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsBeamsintersect />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/beamintersectsy"
          element={
            <PageWrapper title={`utils.beamIntersectsY()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsBeamintersectsy />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/beamintersectsx"
          element={
            <PageWrapper title={`utils.beamIntersectsX()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsBeamintersectsx />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/beamintersectsline"
          element={
            <PageWrapper title={`utils.beamIntersectsLine()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsBeamintersectsline />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/beamintersectscurve"
          element={
            <PageWrapper title={`utils.beamIntersectsCurve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsBeamintersectscurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/beamintersectscircle"
          element={
            <PageWrapper title={`utils.beamIntersectsCircle()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsBeamintersectscircle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/utils/applytransformtopoint"
          element={
            <PageWrapper title={`utils.applyTransformToPoint()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiUtilsApplytransformtopoint />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store/unset"
          element={
            <PageWrapper title={`Store.unset()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStoreUnset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store/setifunset"
          element={
            <PageWrapper title={`Store.setIfUnset()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStoreSetifunset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store/set"
          element={
            <PageWrapper title={`Store.set()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStoreSet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store/push"
          element={
            <PageWrapper title={`Store.push()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStorePush />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store/logs"
          element={
            <PageWrapper title={`Store.logs`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStoreLogs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store/get"
          element={
            <PageWrapper title={`Store.get()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStoreGet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/store/extend"
          element={
            <PageWrapper title={`Store.extend()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStoreExtend />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/home"
          element={
            <PageWrapper title={`Stack.home()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackHome />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/getpartnames"
          element={
            <PageWrapper title={`Stack.getPartNames()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackGetpartnames />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/getpartlist"
          element={
            <PageWrapper title={`Stack.getPartList()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackGetpartlist />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/getanchor"
          element={
            <PageWrapper title={`Stack.getAnchor()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackGetanchor />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/generatetransform"
          element={
            <PageWrapper title={`Stack.generateTransform()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackGeneratetransform />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/attr"
          element={
            <PageWrapper title={`Stack.attr()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackAttr />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/asrenderprops"
          element={
            <PageWrapper title={`Stack.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/stack/addpart"
          element={
            <PageWrapper title={`Stack.addPart()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiStackAddpart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/snippet/scale"
          element={
            <PageWrapper title={`Snippet.scale()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSnippetScale />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/snippet/rotate"
          element={
            <PageWrapper title={`Snippet.rotate()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSnippetRotate />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/snippet/clone"
          element={
            <PageWrapper title={`Snippet.clone()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSnippetClone />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/snippet/attr"
          element={
            <PageWrapper title={`Snippet.attr()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSnippetAttr />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/snippet/asrenderprops"
          element={
            <PageWrapper title={`Snippet.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiSnippetAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/translate"
          element={
            <PageWrapper title={`Point.translate()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointTranslate />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/slope"
          element={
            <PageWrapper title={`Point.slope()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointSlope />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/sitsroughlyon"
          element={
            <PageWrapper title={`Point.sitsRoughlyOn()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointSitsroughlyon />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/sitson"
          element={
            <PageWrapper title={`Point.sitsOn()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointSitson />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/shifttowards"
          element={
            <PageWrapper title={`Point.shiftTowards()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointShifttowards />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/shiftoutwards"
          element={
            <PageWrapper title={`Point.shiftOutwards()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointShiftoutwards />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/shiftfractiontowards"
          element={
            <PageWrapper title={`Point.shiftFractionTowards()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointShiftfractiontowards />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/shift"
          element={
            <PageWrapper title={`Point.shift()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointShift />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/settext"
          element={
            <PageWrapper title={`Point.setText()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointSettext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/setcircle"
          element={
            <PageWrapper title={`Point.setCircle()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointSetcircle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/rotate"
          element={
            <PageWrapper title={`Point.rotate()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointRotate />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/flipy"
          element={
            <PageWrapper title={`Point.flipY()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointFlipy />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/flipx"
          element={
            <PageWrapper title={`Point.flipX()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointFlipx />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/dy"
          element={
            <PageWrapper title={`Point.dy()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointDy />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/dx"
          element={
            <PageWrapper title={`Point.dx()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointDx />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/dist"
          element={
            <PageWrapper title={`Point.dist()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointDist />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/copy"
          element={
            <PageWrapper title={`Point.copy()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointCopy />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/clone"
          element={
            <PageWrapper title={`Point.clone()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointClone />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/attr"
          element={
            <PageWrapper title={`Point.attr()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointAttr />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/asrenderprops"
          element={
            <PageWrapper title={`Point.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/angle"
          element={
            <PageWrapper title={`Point.angle()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointAngle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/addtext"
          element={
            <PageWrapper title={`Point.addText()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointAddtext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/point/addcircle"
          element={
            <PageWrapper title={`Point.addCircle()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPointAddcircle />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/use"
          element={
            <PageWrapper title={`Pattern.use()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternUse />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/sampleoption"
          element={
            <PageWrapper title={`Pattern.sampleOption()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternSampleoption />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/samplemodels"
          element={
            <PageWrapper title={`Pattern.sampleModels()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternSamplemodels />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/samplemeasurement"
          element={
            <PageWrapper title={`Pattern.sampleMeasurement()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternSamplemeasurement />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/sample"
          element={
            <PageWrapper title={`Pattern.sample()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternSample />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/render"
          element={
            <PageWrapper title={`Pattern.render()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternRender />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/on"
          element={
            <PageWrapper title={`Pattern.on()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternOn />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/getrenderprops"
          element={
            <PageWrapper title={`Pattern.getRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternGetrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/getlogs"
          element={
            <PageWrapper title={`Pattern.getLogs()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternGetlogs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/getconfig"
          element={
            <PageWrapper title={`Pattern.getConfig()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternGetconfig />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/draftpartforset"
          element={
            <PageWrapper title={`Pattern.draftPartForSet()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternDraftpartforset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/draft"
          element={
            <PageWrapper title={`Pattern.draft()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternDraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/pattern/addpart"
          element={
            <PageWrapper title={`Pattern.addPart()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPatternAddpart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/units"
          element={
            <PageWrapper title={`Part.units()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartUnits />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/unhide"
          element={
            <PageWrapper title={`Part.unhide()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartUnhide />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/shorthand"
          element={
            <PageWrapper title={`Part.shorthand()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartShorthand />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/sethidden"
          element={
            <PageWrapper title={`Part.setHidden()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartSethidden />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/hide"
          element={
            <PageWrapper title={`Part.hide()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartHide />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/getid"
          element={
            <PageWrapper title={`Part.getId()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartGetid />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/draft"
          element={
            <PageWrapper title={`The part's draft method`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartDraft />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config"
          element={
            <PageWrapper title={`Parts: Configuration`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfig />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/attr"
          element={
            <PageWrapper title={`Part.attr()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartAttr />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/asrenderprops"
          element={
            <PageWrapper title={`Part.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/unhide"
          element={
            <PageWrapper title={`Path.unhide()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathUnhide />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/ucurve"
          element={
            <PageWrapper title={`Path._curve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathUcurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/trim"
          element={
            <PageWrapper title={`Path.trim()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathTrim />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/translate"
          element={
            <PageWrapper title={`Path.translate()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathTranslate />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/start"
          element={
            <PageWrapper title={`Path.start()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathStart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/split"
          element={
            <PageWrapper title={`Path.split()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathSplit />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/smurve_"
          element={
            <PageWrapper title={`Path.smurve_()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathSmurve_ />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/smurve"
          element={
            <PageWrapper title={`Path.smurve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathSmurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/shiftfractionalong"
          element={
            <PageWrapper title={`Path.shiftFractionAlong()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathShiftfractionalong />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/shiftalong"
          element={
            <PageWrapper title={`Path.shiftAlong()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathShiftalong />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/settext"
          element={
            <PageWrapper title={`Path.setText()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathSettext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/sethidden"
          element={
            <PageWrapper title={`Path.setHidden()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathSethidden />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/setclass"
          element={
            <PageWrapper title={`Path.setClass()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathSetclass />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/roughlength"
          element={
            <PageWrapper title={`Path.roughLength()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathRoughlength />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/rotate"
          element={
            <PageWrapper title={`Path.rotate()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathRotate />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/reverse"
          element={
            <PageWrapper title={`Path.reverse()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathReverse />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/projectpoint"
          element={
            <PageWrapper title={`Path.projectPoint()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathProjectpoint />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/offset"
          element={
            <PageWrapper title={`Path.offset()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathOffset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/noop"
          element={
            <PageWrapper title={`Path.noop()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathNoop />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/move"
          element={
            <PageWrapper title={`Path.move()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathMove />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/measurealong"
          element={
            <PageWrapper title={`Path.measureAlong()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathMeasurealong />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/line"
          element={
            <PageWrapper title={`Path.line()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathLine />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/length"
          element={
            <PageWrapper title={`Path.length()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathLength />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/join"
          element={
            <PageWrapper title={`Path.join()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathJoin />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/intersectsy"
          element={
            <PageWrapper title={`Path.intersectsY()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathIntersectsy />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/intersectsx"
          element={
            <PageWrapper title={`Path.intersectsX()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathIntersectsx />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/intersectsbeam"
          element={
            <PageWrapper title={`Path.intersectsBeam()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathIntersectsbeam />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/intersects"
          element={
            <PageWrapper title={`Path.intersects()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathIntersects />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/insop"
          element={
            <PageWrapper title={`Path.insop()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathInsop />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/hide"
          element={
            <PageWrapper title={`Path.hide()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathHide />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/end"
          element={
            <PageWrapper title={`Path.end()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathEnd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/edge"
          element={
            <PageWrapper title={`Path.edge()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathEdge />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/divide"
          element={
            <PageWrapper title={`Path.divide()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathDivide />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/curve_"
          element={
            <PageWrapper title={`Path.curve_()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathCurve_ />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/curve"
          element={
            <PageWrapper title={`Path.curve()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathCurve />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/combine"
          element={
            <PageWrapper title={`Path.combine()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathCombine />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/close"
          element={
            <PageWrapper title={`Path.close()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathClose />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/clone"
          element={
            <PageWrapper title={`Path.clone()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathClone />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/clean"
          element={
            <PageWrapper title={`Path.clean()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathClean />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/circlesegment"
          element={
            <PageWrapper title={`Path.circleSegment()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathCirclesegment />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/bbox"
          element={
            <PageWrapper title={`Path.bbox()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathBbox />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/attr"
          element={
            <PageWrapper title={`Path.attr()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathAttr />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/asrenderprops"
          element={
            <PageWrapper title={`Path.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/aspathstring"
          element={
            <PageWrapper title={`Path.asPathString()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathAspathstring />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/angleat"
          element={
            <PageWrapper title={`Path.angleAt()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathAngleat />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/addtext"
          element={
            <PageWrapper title={`Path.addText()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathAddtext />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/path/addclass"
          element={
            <PageWrapper title={`Path.addClass()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPathAddclass />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs/setifunset"
          element={
            <PageWrapper title={`Defs.setIfUnset()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefsSetifunset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs/set"
          element={
            <PageWrapper title={`Defs.set()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefsSet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs/render"
          element={
            <PageWrapper title={`Defs.render()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefsRender />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs/remove"
          element={
            <PageWrapper title={`Defs.remove()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefsRemove />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs/get"
          element={
            <PageWrapper title={`Defs.get()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefsGet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs/clone"
          element={
            <PageWrapper title={`Defs.clone()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefsClone />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/defs/asrenderprops"
          element={
            <PageWrapper title={`Defs.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiDefsAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/setifunset"
          element={
            <PageWrapper title={`Attributes.setIfUnset()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesSetifunset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/set"
          element={
            <PageWrapper title={`Attributes.set()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesSet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/renderifprefixis"
          element={
            <PageWrapper title={`Attributes.renderIfPrefixIs()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesRenderifprefixis />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/renderascss"
          element={
            <PageWrapper title={`Attributes.renderAsCss()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesRenderascss />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/render"
          element={
            <PageWrapper title={`Attributes.render()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesRender />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/remove"
          element={
            <PageWrapper title={`Attributes.remove()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesRemove />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/getasarray"
          element={
            <PageWrapper title={`Attributes.getAsArray()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesGetasarray />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/get"
          element={
            <PageWrapper title={`Attributes.get()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesGet />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/clone"
          element={
            <PageWrapper title={`Attributes.clone()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesClone />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/asrenderprops"
          element={
            <PageWrapper title={`Attributes.asRenderProps()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesAsrenderprops />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/aspropsifprefixis"
          element={
            <PageWrapper title={`Attributes.asPropsIfPrefixIs()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesAspropsifprefixis />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/attributes/add"
          element={
            <PageWrapper title={`Attributes.add()`}>
              <MdxWrapper prose={true}>
                <ReferenceApiAttributesAdd />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors/frontmatter/structure"
          element={
            <PageWrapper title={`Structure`}>
              <MdxWrapper prose={true}>
                <HowtosEditorsFrontmatterStructure />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors/frontmatter/multi-line"
          element={
            <PageWrapper title={`Multi-line text`}>
              <MdxWrapper prose={true}>
                <HowtosEditorsFrontmatterMultiline />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors/frontmatter/lists"
          element={
            <PageWrapper title={`Lists or arrays`}>
              <MdxWrapper prose={true}>
                <HowtosEditorsFrontmatterLists />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/howtos/editors/frontmatter/about"
          element={
            <PageWrapper title={`About Frontmatter`}>
              <MdxWrapper prose={true}>
                <HowtosEditorsFrontmatterAbout />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/usestateobject"
          element={
            <PageWrapper title={`useStateObject`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUsestateobject />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/useselection"
          element={
            <PageWrapper title={`useSelection`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUseselection />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/usefilter"
          element={
            <PageWrapper title={`useFilter`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUsefilter />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/usedesigntranslation"
          element={
            <PageWrapper title={`useDesignTranslation`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUsedesigntranslation />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/usedesign"
          element={
            <PageWrapper title={`useDesign`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUsedesign />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/usecontrol"
          element={
            <PageWrapper title={`useControl`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUsecontrol />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/usebackend"
          element={
            <PageWrapper title={`useBackend`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUsebackend />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/hooks/useaccount"
          element={
            <PageWrapper title={`useAccount`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactHooksUseaccount />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/context/modal"
          element={
            <PageWrapper title={`Modal`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactContextModal />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/context/loadingstatus"
          element={
            <PageWrapper title={`LoadingStatus`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactContextLoadingstatus />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/yaml"
          element={
            <PageWrapper title={`Yaml`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsYaml />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/xray"
          element={
            <PageWrapper title={`Xray`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsXray />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/ux"
          element={
            <PageWrapper title={`Ux`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsUx />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/uuid"
          element={
            <PageWrapper title={`Uuid`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsUuid />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/time"
          element={
            <PageWrapper title={`Time`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsTime />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/table"
          element={
            <PageWrapper title={`Table`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsTable />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/tab"
          element={
            <PageWrapper title={`Tab`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsTab />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/stats"
          element={
            <PageWrapper title={`Stats`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsStats />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/spinner"
          element={
            <PageWrapper title={`Spinner`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsSpinner />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/signup"
          element={
            <PageWrapper title={`SignUp`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsSignup />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/signin"
          element={
            <PageWrapper title={`SignIn`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsSignin />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/role"
          element={
            <PageWrapper title={`Role`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsRole />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/profile"
          element={
            <PageWrapper title={`Profile`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsProfile />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/popout"
          element={
            <PageWrapper title={`Popout`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsPopout />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/pattern"
          element={
            <PageWrapper title={`Pattern`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsPattern />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/patrons"
          element={
            <PageWrapper title={`Patrons`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsPatrons />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/number"
          element={
            <PageWrapper title={`Number`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsNumber />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/null"
          element={
            <PageWrapper title={`Null`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsNull />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/newsletter"
          element={
            <PageWrapper title={`Newsletter`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsNewsletter />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/modal"
          element={
            <PageWrapper title={`Modal`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsModal />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/mini"
          element={
            <PageWrapper title={`Mini`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsMini />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/markdown"
          element={
            <PageWrapper title={`Markdown`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsMarkdown />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/logo"
          element={
            <PageWrapper title={`Logo`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsLogo />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/link"
          element={
            <PageWrapper title={`Link`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsLink />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/linedrawing"
          element={
            <PageWrapper title={`Linedrawing`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsLinedrawing />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/layout"
          element={
            <PageWrapper title={`Layout`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsLayout />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/keyval"
          element={
            <PageWrapper title={`KeyVal`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsKeyval />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/json"
          element={
            <PageWrapper title={`Json`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsJson />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/input"
          element={
            <PageWrapper title={`Input`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsInput />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/icon"
          element={
            <PageWrapper title={`Icon`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsIcon />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/highlight"
          element={
            <PageWrapper title={`Highlight`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsHighlight />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/heading"
          element={
            <PageWrapper title={`Heading`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsHeading />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/editor"
          element={
            <PageWrapper title={`Editor`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsEditor />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/echart"
          element={
            <PageWrapper title={`Echart`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsEchart />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/docusaurus"
          element={
            <PageWrapper title={`Docusaurus`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsDocusaurus />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/diffviewer"
          element={
            <PageWrapper title={`DiffViewer`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsDiffviewer />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/curatedset"
          element={
            <PageWrapper title={`CuratedSet`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsCuratedset />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/control"
          element={
            <PageWrapper title={`Control`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsControl />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/collection"
          element={
            <PageWrapper title={`Collection`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsCollection />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/button"
          element={
            <PageWrapper title={`Button`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsButton />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/breadcrumbs"
          element={
            <PageWrapper title={`Breadcrumbs`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsBreadcrumbs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/admin"
          element={
            <PageWrapper title={`Admin`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsAdmin />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/packages/react/components/account"
          element={
            <PageWrapper title={`Account`}>
              <MdxWrapper prose={true}>
                <ReferencePackagesReactComponentsAccount />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/name"
          element={
            <PageWrapper title={`Naming parts`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigName />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/stack"
          element={
            <PageWrapper title={`Assigning parts to stacks`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigStack />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options"
          element={
            <PageWrapper title={`Part options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptions />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/plugins"
          element={
            <PageWrapper title={`Part plugins`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigPlugins />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/measurements"
          element={
            <PageWrapper title={`Part measurements`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigMeasurements />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/hide"
          element={
            <PageWrapper title={`Hiding parts`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigHide />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/dependencies"
          element={
            <PageWrapper title={`Part dependencies`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigDependencies />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/pct"
          element={
            <PageWrapper title={`Percentage options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsPct />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/mm"
          element={
            <PageWrapper title={`Millimeter options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsMm />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/deg"
          element={
            <PageWrapper title={`Degree options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsDeg />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/counter"
          element={
            <PageWrapper title={`Counter options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsCounter />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/extend"
          element={
            <PageWrapper title={`Extending options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsExtend />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/bool"
          element={
            <PageWrapper title={`Boolean options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsBool />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/const"
          element={
            <PageWrapper title={`Constant options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsConst />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/list"
          element={
            <PageWrapper title={`List options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsList />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/pct/toabs"
          element={
            <PageWrapper title={`Reporting a percentage option value in millimeter`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsPctToabs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/pct/snap"
          element={
            <PageWrapper title={`Snapped percentage options`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsPctSnap />
              </MdxWrapper>
            </PageWrapper>
          }
        />
        <Route
          path="/reference/api/part/config/options/pct/fromabs"
          element={
            <PageWrapper title={`Setting a value in millimeter as a percentage option`}>
              <MdxWrapper prose={true}>
                <ReferenceApiPartConfigOptionsPctFromabs />
              </MdxWrapper>
            </PageWrapper>
          }
        />
      </Routes>
    </Suspense>
  )
}
