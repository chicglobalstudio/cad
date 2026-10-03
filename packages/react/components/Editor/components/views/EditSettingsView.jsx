// Dependencies
import { clone } from '@freesewing/utils'
import yaml from 'yaml'
// Hooks
import React, { useState } from 'react'
import { useStateObject } from '@freesewing/react/hooks/useStateObject'
import { useTheme } from '@freesewing/react/hooks/useTheme'
// Components
import { H1, H4 } from '@freesewing/react/components/Heading'
import { DiffViewer, diffCheck } from '@freesewing/react/components/DiffViewer'
import { MobileMenu } from '../MobileMenu.jsx'
import { ResetIcon, OkIcon } from '@freesewing/react/components/Icon'
import CodeMirror from '@uiw/react-codemirror'
import { basicDark, basicLight } from '@uiw/codemirror-themes-all'
import { yaml as yamlLang } from '@codemirror/lang-yaml'

/**
 * This is the editSettings view
 *
 * @param {Object} props - All the props
 * @param {Function} props.config - The editor configuration
 * @param {Object} props.state - The editor state object
 * @param {Object} props.update - Helper object for updating the editor state
 */
export const EditSettingsView = (props) => {
  const { state, config, update } = props

  return (
    <>
      <MobileMenu state={state} {...{ config, update }} />
      <div className="m-auto mt-8 max-w-7xl px-4 mb-16">
        <H1>Edit settings by hand</H1>
        <p className="mb-4">
          You can hand-edit your pattern settings below.
          <br />
          The changes will not take effect until you click the <b>Save Settings</b> button at the
          bottom.
        </p>
        <PrimedSettingsEditor {...props} />
      </div>
    </>
  )
}

/**
 * This is the React component for the settings editor itself
 */
export const PrimedSettingsEditor = (props) => {
  const { theme } = useTheme()
  const darkThemes = ['dark', 'chocolate', 'dim', 'dracula', 'hax0r']
  const editorTheme = darkThemes.includes(theme) ? basicDark : basicLight

  /*
   * Destructure props
   */
  const { state } = props
  const stateSettings = state.settings || {} // Guard against undefined settings

  /*
   * React state
   */
  /* eslint-disable-next-line no-unused-vars */
  const [settings, update, setSettings] = useStateObject(stateSettings) // Holds the settings
  const [showDelta, setShowDelta] = useState(false)
  const [localYaml, setLocalYaml] = useState(yaml.stringify(stateSettings)) // Holds the settings as YAML

  /*
   * Method to revert to the settings in the editor state
   */
  const revert = () => {
    setSettings(clone(stateSettings))
    setLocalYaml(yaml.stringify(stateSettings))
  }

  /*
   * Method to save to the settings into the editor state
   */
  const save = () => {
    props.update.state('settings', yaml.parse(localYaml))
  }

  if (!settings) return null

  /*
   * Handle settings delta
   */
  const delta =
    diffCheck(yaml.stringify(stateSettings), yaml.stringify(settings)).length > 1 ? true : false

  const onChangeYaml = (input) => {
    let newSettings
    try {
      newSettings = yaml.parse(input)
      if (newSettings) {
        setLocalYaml(input)
        setSettings(newSettings)
      }
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <>
      <CodeMirror
        value={localYaml}
        height="50vh"
        onChange={onChangeYaml}
        extensions={[yamlLang()]}
        theme={editorTheme}
      />
      {delta ? (
        <>
          <H4>You have made changes</H4>
          <p>Your settings have been edited, and are now different from the editor settings.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 w-full">
            <button
              className="btn btn-primary btn-outline"
              onClick={() => setShowDelta(!showDelta)}
            >
              {showDelta ? 'Hide' : 'Show'} Changes
            </button>
            <button
              className="btn btn-primary flex flex-row items-center justify-between"
              onClick={save}
            >
              <OkIcon stroke={3} />
              Save Settings
            </button>
            <button
              className="btn btn-error btn-outline flex flex-row items-center justify-between"
              onClick={revert}
            >
              <ResetIcon />
              Revert Settings
            </button>
          </div>
          {showDelta ? (
            <div className="my-4 w-full overflow-scroll">
              <DiffViewer
                oldValue={yaml.stringify(stateSettings)}
                newValue={yaml.stringify(settings)}
                extraLinesSurroundingDiff="1"
                fromTitle="Currently deployed settings"
                toTitle="Your edits"
              />
            </div>
          ) : null}
        </>
      ) : null}
    </>
  )
}
