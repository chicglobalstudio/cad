import React from 'react'
import { ZoomContextProvider } from './ZoomablePattern.jsx'
//import { HeaderMenu } from './HeaderMenu.jsx'
import { MobileMenu } from './MobileMenu.jsx'
import { DesignOptionsMenu } from './menus/DesignOptionsMenu.jsx'
import { CoreSettingsMenu } from './menus/CoreSettingsMenu.jsx'
import { UiPreferencesMenu } from './menus/UiPreferencesMenu.jsx'
import { LayoutSettingsMenu } from './menus/LayoutMenu.jsx'
import { TestOptionsMenu, TestMeasurementsMenu } from './menus/TestMenu.jsx'
import { useDesignTranslation } from '@freesewing/react/hooks/useDesignTranslation'

/**
 * A layout for views that include a drafted pattern
 *
 * @param {object} config - The editor configuration
 * @param {object} settings - The pattern settings/state
 * @param {object} ui - The UI settings/state
 * @param {object} update - Object holding methods to manipulate state
 * @param {function} Design - The Design contructor
 * @param {object] pattern - The drafted pattern
 */
export const PatternLayout = (props) => {
  const { Design, pattern, update, config } = props
  const i18n = useDesignTranslation(Design.designConfig.data.id)

  return (
    <ZoomContextProvider>
      <div className="flex flex-col h-full">
        {/*
        <HeaderMenu
          state={props.state}
          {...{ update, Design, pattern, config, strings: props.strings }}
        />
        */}
        <div className="flex lg:flex-row grow lg:max-h-[90vh] max-h-[calc(100vh-3rem)] h-full py-2 lg:mt-2">
          <div className="lg:w-2/3 flex flex-col h-full grow p-2 shadow mx-2">{props.output}</div>
          <PatternAsideMenu {...props} i18n={i18n} />
        </div>
      </div>
      <MobileMenu
        state={props.state}
        {...{ update, Design, pattern, config, strings: props.strings }}
      />
    </ZoomContextProvider>
  )
}

const PatternAsideMenu = (props) => {
  if (!props.state.ui?.aside) return null
  if (props.state.view === 'draft' || props.state.view === 'inspect')
    return (
      <PatternAsideWrapper>
        <h5 className="capitalize prose">{props.pattern.designConfig.data.id} Options</h5>
        <SideMenuUl>
          <DesignOptionsMenu {...props} />
        </SideMenuUl>
        <h5 className="prose">Core Settings</h5>
        <SideMenuUl>
          <CoreSettingsMenu {...props} />
        </SideMenuUl>
        <h5 className="prose">UI Preferences</h5>
        <SideMenuUl>
          <UiPreferencesMenu {...props} />
        </SideMenuUl>
      </PatternAsideWrapper>
    )
  if (props.state.view === 'layout')
    return (
      <PatternAsideWrapper>
        <h5>Layout Settings</h5>
        <SideMenuUl>
          <LayoutSettingsMenu {...props} />
        </SideMenuUl>
      </PatternAsideWrapper>
    )
  if (props.state.view === 'test')
    return (
      <PatternAsideWrapper>
        <h5>Test Design Options</h5>
        <SideMenuUl>
          <TestOptionsMenu {...props} />
        </SideMenuUl>
        <h5>Test Measurements</h5>
        <SideMenuUl>
          <TestMeasurementsMenu {...props} />
        </SideMenuUl>
      </PatternAsideWrapper>
    )

  return null
}

const PatternAsideWrapper = ({ children }) => (
  <div className={`hidden lg:block w-1/3 shrink grow-0 lg:p-4 max-w-2xl h-full overflow-scroll`}>
    {children}
  </div>
)

export const SideMenuUl = ({ children }) => (
  <div
    className="menu dropdown-content flex-nowrap bg-base-200 rounded-box z-50 w-full p-0 pl-0 mb-2"
    style={{ padding: 0 }}
  >
    {children}
  </div>
)
