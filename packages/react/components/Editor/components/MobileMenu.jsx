// Dependencies
import { missingMeasurements, flattenFlags } from '../lib/index.jsx'
// Hooks
import React, { useState, useEffect, useContext } from 'react'
import { useBackend } from '@freesewing/react/hooks/useBackend'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useDesignTranslation } from '@freesewing/react/hooks/useDesignTranslation'
// Components
import { Null } from '@freesewing/react/components/Null'
import { ViewIcon, viewLabels } from './views/index.jsx'
import { Tooltip } from './Tooltip.jsx'
import { ZoomContext } from './ZoomablePattern.jsx'
import {
  AsideIcon,
  CompactIcon,
  DetailIcon,
  ExpandIcon,
  ExportIcon,
  FixmeIcon,
  FlagIcon,
  MeasurementsIcon,
  OptionsIcon,
  PaperlessIcon,
  PatternIcon,
  PrintIcon,
  ResetAllIcon,
  ResetIcon,
  RightIcon,
  RocketIcon,
  RotateIcon,
  SaIcon,
  SaveAsIcon,
  SaveIcon,
  SettingsIcon,
  TrashIcon,
  UiIcon,
  UndoIcon,
  UnitsIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from '@freesewing/react/components/Icon'
import { ButtonFrame } from '@freesewing/react/components/Input'
import { DesignOptionsMenu } from './menus/DesignOptionsMenu.jsx'
import { CoreSettingsMenu } from './menus/CoreSettingsMenu.jsx'
import { UiPreferencesMenu } from './menus/UiPreferencesMenu.jsx'
import { LayoutSettingsMenu } from './menus/LayoutMenu.jsx'
import { TestOptionsMenu, TestMeasurementsMenu } from './menus/TestMenu.jsx'
import { FlagsAccordionEntries } from './Flag.jsx'
import { UndoStep } from './views/UndosView.jsx'

/*
 * Lookup object for header menu icons
 */
const headerMenuIcons = {
  flag: FlagIcon,
  options: OptionsIcon,
  right: RightIcon,
  settings: SettingsIcon,
  ui: UiIcon,
  layout: PrintIcon,
  measurements: MeasurementsIcon,
  zoom: ZoomInIcon,
}

export const MobileMenuIcon = (props) => {
  const { name, extraClasses = '' } = props
  const Icon = headerMenuIcons[name] || FixmeIcon

  // FIXME: Remove this when ready
  if (!headerMenuIcons[name]) console.log('FIXME: Add headerMenuIcon for ', name)

  return <Icon {...props} className={`h-5 w-5 ${extraClasses}`} />
}

export const MobileMenuDraftView = (props) => {
  const i18n = useDesignTranslation(props.Design.designConfig.data.id)
  const flags = props.pattern?.setStores?.[0]?.plugins?.['plugin-annotations']?.flags

  return (
    <>
      <div className="flex flex-row items-center gap-0.5 lg:gap-1">
        <MobileMenuDraftViewDesignOptions {...props} i18n={i18n} />
        <MobileMenuDraftViewCoreSettings {...props} i18n={i18n} />
        <MobileMenuDraftViewUiPreferences {...props} i18n={i18n} />
        {flags ? <MobileMenuDraftViewFlags {...props} flags={flags} i18n={i18n} /> : null}
        <MobileMenuDraftViewZoom {...props} i18n={i18n} />
      </div>
      <MobileMenuDraftViewIcons {...props} />
      <MobileMenuUndoIcons {...props} />
      <MobileMenuSaveIcons {...props} />
    </>
  )
}

export const MobileMenuTestView = (props) => {
  const i18n = useDesignTranslation(props.Design.designConfig.data.id)

  return (
    <>
      <MobileMenuTestViewDesignOptions {...props} i18n={i18n} />
      <MobileMenuTestViewDesignMeasurements {...props} />
      <MobileMenuTestIcons {...props} i18n={i18n} />
    </>
  )
}

export const MobileMenuTestViewDesignOptions = (props) => {
  return (
    <MobileMenuDropdown
      {...props}
      id="designOptions"
      tooltip="See how design options influence the pattern being generated."
      toggle={
        <>
          <MobileMenuIcon name="options" extraClasses="text-secondary" />
          <span className="hidden lg:inline">Test Options</span>
        </>
      }
    >
      <TestOptionsMenu {...props} />
    </MobileMenuDropdown>
  )
}

export const MobileMenuTestViewDesignMeasurements = (props) => {
  return (
    <MobileMenuDropdown
      {...props}
      id="designMeasurements"
      tooltip="See how changes to a measurement influence the pattern being generated."
      toggle={
        <>
          <MobileMenuIcon name="measurements" extraClasses="text-secondary" />
          <span className="hidden lg:inline">Test Measurements</span>
        </>
      }
    >
      <TestMeasurementsMenu {...props} />
    </MobileMenuDropdown>
  )
}

export const MobileMenuDropdown = (props) => {
  const { toggle, open, setOpen, id, tooltip } = props

  return props.disabled ? (
    <button
      disabled
      tabIndex={0}
      role="button"
      className={`btn btn-ghost hover:bg-secondary/20 hover:border-solid hover:border-2 hover:border-secondary border border-secondary border-2 border-dotted btn-sm px-2 z-20 relative`}
    >
      {toggle}
    </button>
  ) : (
    <>
      <Tooltip tip={tooltip}>
        <button
          className="btn"
          popoverTarget={`popover-${id}`}
          style={{ anchorName: `--anchor-${id}` }}
        >
          {toggle}
        </button>
      </Tooltip>
      <div
        className="menu dropdown bg-base-200/90 rounded-box w-screen overflow-y-scroll -translate-y-14"
        popover="auto"
        id={`popover-${id}`}
        style={{ padding: 0, maxHeight: 'calc(100vh - 8rem)', positionAnchor: `--anchor-${id}` }}
      >
        <ul className="p-2 max-w-7xl mx-auto">{props.children} </ul>
      </div>
    </>
  )
}

export const MobileMenuDraftViewDesignOptions = (props) => (
  <MobileMenuDropdown
    {...props}
    id="designOptions"
    tooltip="These options are specific to this design. You can use them to customize your pattern in a variety of ways."
    toggle={
      <>
        <MobileMenuIcon name="options" extraClasses="text-secondary" />
        <span className="hidden lg:inline capitalize">
          {props.state.design ? props.state.design : 'Design'} Options
        </span>
      </>
    }
  >
    <DesignOptionsMenu {...props} />
  </MobileMenuDropdown>
)

export const MobileMenuDraftViewCoreSettings = (props) => {
  return (
    <MobileMenuDropdown
      {...props}
      tooltip="These settings are not specific to the design, but instead allow you to customize various parameters of the FreeSewing core library, which generates the design for you."
      id="coreSettings"
      toggle={
        <>
          <MobileMenuIcon name="settings" extraClasses="text-secondary" />
          <span className="hidden lg:inline">Core Settings</span>
        </>
      }
    >
      <CoreSettingsMenu {...props} />
    </MobileMenuDropdown>
  )
}

export const MobileMenuDraftViewUiPreferences = (props) => {
  return (
    <MobileMenuDropdown
      {...props}
      tooltip="These preferences control the UI (User Interface) of the pattern editor"
      id="uiPreferences"
      toggle={
        <>
          <MobileMenuIcon name="ui" extraClasses="text-secondary" />
          <span className="hidden lg:inline">UI Preferences</span>
        </>
      }
    >
      <UiPreferencesMenu {...props} />
    </MobileMenuDropdown>
  )
}

export const MobileMenuDraftViewFlags = (props) => {
  const flatFlags = flattenFlags(props.flags)
  const count = Object.keys(flatFlags).length

  const hasError = Object.values(flatFlags).some((it) => it.type === 'error')
  const hasWarning = Object.values(flatFlags).some((it) => it.type === 'warn')
  return (
    <MobileMenuDropdown
      {...props}
      tooltip="Some issues about your current pattern need your attention."
      id="flags"
      toggle={
        <>
          <MobileMenuIcon name="flag" extraClasses="text-secondary" />
          <span className="hidden lg:inline">
            Flags
            <NumberBadge
              value={count}
              color={hasError ? 'error' : hasWarning ? 'warning' : 'secondary'}
            />
          </span>
        </>
      }
    >
      <FlagsAccordionEntries {...props} />
    </MobileMenuDropdown>
  )
}

export const MobileMenuDraftViewZoom = (props) => {
  const { renderProps, rotate, components = {}, strings = {} } = props
  const { onTransformed, zoomFunctions, setZoomFunctions } = useContext(ZoomContext)
  const btnClasses = `w-full flex flex-row items-center justify-between py-2 px-4 hover:cursor-pointer hover:bg-base-300`

  return (
    <MobileMenuDropdown
      {...props}
      tooltip="Zoom or rotate your pattern."
      id="zoom"
      toggle={
        <>
          <MobileMenuIcon name="zoom" extraClasses="text-secondary" />
          <span className="hidden lg:inline">Zoom</span>
        </>
      }
    >
      <div className="flex flex-col gap-0 items-center">
        {props.update ? (
          <button
            onClick={() => props.update.ui('rotate', props.state?.ui?.rotate ? 0 : 1)}
            className={btnClasses}
          >
            <RotateIcon className="h-6 w-6" />
            <span className="pl-4">Rotate</span>
            <RotateIcon className="h-6 w-6" className="w-6 h-6 hidden xl:inline" />
          </button>
        ) : null}
        <button
          onClick={() => (zoomFunctions.zoomIn ? zoomFunctions.zoomIn() : null)}
          className={btnClasses}
        >
          <ZoomInIcon />
          <span className="pl-4">Zoom In</span>
          <ZoomInIcon className="w-6 h-6 hidden xl:inline" />
        </button>
        <button
          onClick={() => (zoomFunctions.zoomOut ? zoomFunctions.zoomOut() : null)}
          className={btnClasses}
        >
          <ZoomOutIcon />
          <span className="pl-4">Zoom Out</span>
          <ZoomOutIcon className="w-6 h-6 hidden xl:inline" />
        </button>
        <button
          onClick={() => (zoomFunctions.resetTransform ? zoomFunctions.resetTransform() : null)}
          className={btnClasses}
        >
          <PatternIcon />
          <span className="pl-4">Reset Zoom</span>
          <PatternIcon className="w-6 h-6 hidden xl:inline" />
        </button>
      </div>
    </MobileMenuDropdown>
  )
}

const NumberBadge = ({ value, color = 'secondary', className = '' }) => {
  return (
    <div
      className={`ml-2 inline-flex items-center justify-center rounded-full bg-${color} text-${color}-content text-xs w-5 h-5 leading-none font-semibold ${className}`}
      style={{ lineHeight: '1rem' }}
    >
      {value}
    </div>
  )
}

export const MobileMenuDraftViewIcons = (props) => {
  const { update, state } = props
  const { settings = {} } = state // Guard against undefined settings
  const { account } = useAccount() // we need to know the user's preferred units
  const accountUnits = account.imperial ? 'imperial' : 'metric'
  const Button = MobileMenuButton
  const size = 'w-5 h-5'
  const ux = state.ui.ux
  const levels = {
    ...props.config.uxLevels.core,
    ...props.config.uxLevels.ui,
  }

  // Visual indication between default and non-default settings
  const style = {
    dflt: 'text-current opacity-50',
    custom: 'text-accent',
  }

  return (
    <div className="hidden lg:flex flex-row items-center flex-wrap items-center justify-center px-0.5 lg:px-1">
      {ux >= levels.sa ? (
        <Button
          lgOnly
          updateHandler={update.toggleSa}
          tooltip="Turns Seam Allowance on or off (see Core Settings)"
        >
          <SaIcon className={`${size} ${settings.sabool ? style.custom : style.dflt}`} />
        </Button>
      ) : null}
      {ux >= levels.units ? (
        <Button
          lgOnly
          updateHandler={() =>
            update.settings('units', settings.units === 'imperial' ? 'metric' : 'imperial')
          }
          tooltip="Switches Units between metric and imperial (see Core Settings)"
        >
          <UnitsIcon
            className={`${size} ${settings.units === accountUnits || typeof settings.units === 'undefined' ? style.dflt : style.custom}`}
          />
        </Button>
      ) : null}
      {ux >= levels.paperless ? (
        <Button
          lgOnly
          updateHandler={() => update.settings('paperless', settings.paperless ? 0 : 1)}
          tooltip="Turns Paperless on or off (see Core Settings)"
        >
          <PaperlessIcon className={`${size} ${settings.paperless ? style.custom : style.dflt}`} />
        </Button>
      ) : null}
      {ux >= levels.complete ? (
        <Button
          lgOnly
          updateHandler={() =>
            update.settings('complete', [false, 0, '0'].includes(settings.complete) ? 1 : 0)
          }
          tooltip="Turns Details on or off (see Core Settings)"
        >
          <DetailIcon
            className={`${size} ${[false, 0, '0'].includes(settings.complete) ? style.custom : style.dflt}`}
          />
        </Button>
      ) : null}
      {ux >= levels.expand ? (
        <Button
          lgOnly
          updateHandler={() =>
            update.settings('expand', [false, 0, '0'].includes(settings.expand) ? 1 : 0)
          }
          tooltip="Turns Expand on or off (see Core Settings)"
        >
          {[false, 0, '0'].includes(settings.expand) ? (
            <CompactIcon className={`${size} ${style.custom}`} />
          ) : (
            <ExpandIcon className={`${size} ${style.dflt}`} />
          )}
        </Button>
      ) : null}
      <MobileMenuIconSpacer />
      {ux >= levels.aside ? (
        <Button
          lgOnly
          updateHandler={() => update.ui('aside', state.ui.aside ? 0 : 1)}
          tooltip="Toggles the side menu (see UI Preferences)"
        >
          <AsideIcon className={`${size} ${state.ui.aside ? style.custom : style.dflt}`} />
        </Button>
      ) : null}
      {ux >= levels.renderer ? (
        <Button
          lgOnly
          updateHandler={() =>
            update.ui('renderer', state.ui.renderer === 'react' ? 'svg' : 'react')
          }
          tooltip="Switches the Render Engine between React and SVG (see UI Preferences)"
        >
          <RocketIcon
            className={`${size} ${state.ui.renderer === 'svg' ? style.custom : style.dflt}`}
          />
        </Button>
      ) : null}
    </div>
  )
}

export const MobileMenuUndoIcons = (props) => {
  const { update, state, Design } = props
  const Button = MobileMenuButton
  const size = 'w-5 h-5'
  const undos = state._?.undos && state._.undos.length > 0 ? state._.undos : false

  return (
    <div className="hidden lg:flex flex-row items-center flex-wrap items-center justify-center px-0.5 lg:px-1">
      <Button
        lgOnly
        updateHandler={() => update.restore(0, state._)}
        tooltip="Undo the most recent change"
        disabled={undos ? false : true}
      >
        <UndoIcon className={`${size} ${undos ? 'text-secondary' : ''}`} text="1" />
      </Button>
      <Button
        lgOnly
        updateHandler={() => update.restore(undos.length - 1, state._)}
        tooltip="Undo all changes since the last save point"
        disabled={undos ? false : true}
      >
        <UndoIcon className={`${size} ${undos ? 'text-secondary' : ''}`} text="A" />
      </Button>
      <MobileMenuDropdown
        end
        {...props}
        tooltip={viewLabels.undos.t}
        id="undos"
        disabled={undos ? false : true}
        toggle={
          <>
            <UndoIcon className="w-4 h-4" stroke={3} />
            <span className="hidden lg:inline">Undo</span>
          </>
        }
      >
        {undos ? (
          <>
            {undos.slice(0, 9).map((step, index) => (
              <li key={index}>
                <UndoStep {...{ step, update, state, Design, index }} compact />
              </li>
            ))}
            <li key="view">
              <ButtonFrame dense onClick={() => update.view('undos')}>
                <div className="flex flex-row items-center align-center justify-between gap-2 w-full">
                  <div className="flex flex-row items-center align-start gap-2 grow">
                    <UndoIcon className="w-5 h-5 text-secondary" />
                    {viewLabels.undos.t}
                  </div>
                  {undos.length}
                </div>
              </ButtonFrame>
            </li>
          </>
        ) : null}
      </MobileMenuDropdown>
      <div className="hidden lg:block">
        <Button
          updateHandler={update.clearPattern}
          tooltip="Reset all settings, but keep the design and measurements"
        >
          <TrashIcon className={`${size} text-secondary`} />
        </Button>
        <Button lgOnly updateHandler={update.clearAll} tooltip="Reset the editor completely">
          <ResetAllIcon className={`${size} text-secondary`} />
        </Button>
      </div>
    </div>
  )
}

export const MobileMenuTestIcons = (props) => {
  const { update } = props
  const Button = MobileMenuButton

  return (
    <Button
      updateHandler={() => update.settings('sample', undefined)}
      tooltip="Clear the test so you can select another"
    >
      <ResetIcon /> <span className="hidden lg:inline">Clear Test</span>
    </Button>
  )
}

export const MobileMenuSaveIcons = (props) => {
  const { update, state } = props
  const { settings = {} } = state // Guard against undefined settings
  const backend = useBackend()
  const Button = MobileMenuButton
  const size = 'w-5 h-5'
  const saveable = state._?.undos && state._.undos.length > 0

  /*
   * Save or Save As, depending on state.pattern
   */
  const savePattern = async () => {
    const pid = state.pid || false
    if (pid) {
      const loadingId = 'savePattern'
      update.startLoading(loadingId)
      const patternData = { settings }
      const result = await backend.updatePattern(pid, patternData)
      if (result[0] === 200) {
        update.stopLoading(loadingId)
        update.view('draft')
        update.notifySuccess('Pattern saved')
      } else update.notifyFailure('oops', loadingId)
    } else update.view('save')
  }

  return (
    <div className="hidden lg:flex flex-row items-center flex-wrap items-center justify-center px-2">
      <Button updateHandler={savePattern} tooltip="Save pattern" disabled={saveable ? false : true}>
        <SaveIcon className={`${size} ${saveable ? 'text-success' : ''}`} />
      </Button>
      <Button updateHandler={() => update.view('save')} tooltip="Save pattern as...">
        <SaveAsIcon className={`${size} text-secondary`} />
      </Button>
      <Button lgOnly updateHandler={() => update.view('export')} tooltip="Export pattern">
        <ExportIcon className={`${size} text-secondary`} />
      </Button>
    </div>
  )
}

export const MobileMenuIconSpacer = () => (
  <span className="hidden lg:inline px-1 font-bold opacity-30">|</span>
)

export const MobileMenuButton = ({
  updateHandler,
  children,
  tooltip,
  lgOnly = false,
  disabled = false,
}) => (
  <Tooltip tip={tooltip}>
    <button
      className={`${lgOnly ? 'hidden 2xl:inline' : ''} btn btn-ghost px-1 disabled:bg-transparent`}
      onClick={updateHandler}
      disabled={disabled}
    >
      {children}
    </button>
  </Tooltip>
)

export const MobileMenuSpacer = () => <li></li>

export const MobileMenuViewMenu = (props) => {
  const { config, update, state } = props
  const output = []
  let i = 1
  for (const viewName of [
    'spacer',
    ...config.mainViews,
    'spacer',
    ...config.extraViews,
    'spacerOver3',
    ...config.devViews,
    'spacer',
    'picker',
  ]) {
    if (viewName === 'spacer') output.push(<MobileMenuSpacer key={i} />)
    else if (viewName === 'spacerOver3')
      output.push(state.ui.ux > 3 ? <MobileMenuSpacer key={i} /> : null)
    else if (
      state.ui.ux >= config.uxLevels.views[viewName] &&
      (config.measurementsFreeViews.includes(viewName) || state._.missingMeasurements.length < 1)
    )
      output.push(
        <li key={i} className="mb-1 flex flex-row items-center justify-between w-full">
          <a
            className={`w-full text-base-content
            flex flex-row items-center gap-2 md:gap-4 p-2 px-4
            hover:cursor-pointer hover:text-base-content hover:bg-base-300`}
            onClick={() => update.view(viewName)}
          >
            <ViewIcon
              view={viewName}
              className={`w-6 h-6 grow-0 ${viewName === state.view ? 'text-secondary' : 'text-base-content'}`}
            />
            <span className="text-left grow font-medium text-base-content">
              {viewLabels[viewName]?.t || viewName}
            </span>
          </a>
        </li>
      )
    i++
  }

  return (
    <MobileMenuDropdown
      {...props}
      tooltip="Choose between the main views of the pattern editor"
      id="views"
      toggle={
        <>
          <MobileMenuIcon name="right" stroke={3} extraClasses="text-secondary -rotate-90" />
          <span className="hidden lg:inline">
            {viewLabels[state.view] ? viewLabels[state.view].t : 'Views'}
          </span>
        </>
      }
    >
      {output}
    </MobileMenuDropdown>
  )
}

export const MobileMenuLayoutView = (props) => (
  <div className="flex flex-row items-center">
    <MobileMenuDropdown
      {...props}
      id="layoutOptions"
      tooltip="These options are specific to this design. You can use them to customize your pattern in a variety of ways."
      toggle={
        <>
          <MobileMenuIcon name="layout" extraClasses="text-secondary" />
          <span className="hidden lg:inline">Print Settings</span>
        </>
      }
    >
      <LayoutSettingsMenu {...props} />
    </MobileMenuDropdown>
    <MobileMenuLayoutViewIcons {...props} />
  </div>
)

export const MobileMenuLayoutViewIcons = (props) => {
  const { pattern, update, state } = props
  const { settings = {} } = state // Guard against undefined settings
  const [tweaks, setTweaks] = useState(0)

  // Is the current custom layout an actual layout?
  const layoutValid =
    typeof state.ui.layout === 'object' &&
    state.ui.layout.width &&
    state.ui.layout.height &&
    state.ui.layout.stacks

  useEffect(() => {
    // Handle layout update on drag end
    if (layoutValid) applyLayout()
    setTweaks(tweaks + 1)
  }, [state.ui.layout])

  const applyLayout = () => {
    setTweaks(-1)
    // Do not apply layout if it is not valid
    if (layoutValid) update.settings('layout', state.ui.layout)
    else update.notify({ msg: 'First create a custom layout', icon: 'tip' })
  }
  const resetLayout = () => {
    setTweaks(-1)
    update.ui('layout', true)
    update.settings('layout', true)
  }

  const pages = pattern.setStores[0].get('pages', {})
  const { cols, rows, count } = pages
  const blank = cols * rows - count

  return (
    <>
      <Tooltip tip="Number of pages required for the current layout">
        <span className="px-1 font-bold text-sm block h-8 py-1 opacity-80">
          <span className="">
            {count} pages
            <span className="pl-1 text-xs font-medium">
              ({cols}x{rows}, {blank} blank)
            </span>
          </span>
        </span>
      </Tooltip>
      <Tooltip tip="Generate a PDF that you can print">
        <button
          className="btn btn-ghost btn-sm px-1 disabled:bg-transparent text-secondary"
          onClick={() => update.view('export')}
        >
          <PrintIcon />
        </button>
      </Tooltip>
      <Tooltip tip="Reset the custom layout">
        <button
          className="btn btn-ghost btn-sm px-1 disabled:bg-transparent text-secondary"
          onClick={resetLayout}
        >
          <ResetIcon />
        </button>
      </Tooltip>
    </>
  )
}

const headerMenus = {
  draft: MobileMenuDraftView,
  inspect: MobileMenuDraftView,
  test: MobileMenuTestView,
  layout: MobileMenuLayoutView,
  timing: MobileMenuDraftView,
}

export const MobileMenu = ({ config, Design, pattern, state, update, strings }) => {
  const [open, setOpen] = useState()

  /*
   * Guard views that require measurements agains missing measurements
   * and make sure there's a view-specific header menu
   */
  const ViewSpecificMenu =
    !missingMeasurements(state) && headerMenus[state.view] ? headerMenus[state.view] : Null

  return (
    <div className="fixed bottom-0 left-0 z-20 w-screen bg-base-200">
      <div className="flex flex-row items-center flex-wrap gap-0.5 lg:gap-1 w-full items-start justify-center py-1 md:py-1.5">
        <MobileMenuViewMenu {...{ config, state, update, open, setOpen, strings }} />
        <ViewSpecificMenu {...{ config, state, update, Design, pattern, open, setOpen, strings }} />
      </div>
    </div>
  )
}
