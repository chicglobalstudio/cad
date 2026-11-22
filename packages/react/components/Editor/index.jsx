// Dependencies
import { designs as collectionDesigns } from '@freesewing/collection'
import { capitalize, clone, hasRequiredMeasurements } from '@freesewing/utils'
import { initialEditorState } from './lib/index.jsx'
import { mergeConfig } from './config/index.jsx'
import set from 'lodash/set.js'
import unset from 'lodash/unset.js'
// Hooks
import React, { useState, useEffect } from 'react'
import { useEditorState, statePrefixPath } from './hooks/useEditorState.jsx'
// Components
import { View, viewLabels } from './components/views/index.jsx'
import { Spinner } from '@freesewing/react/components/Spinner'
import { LoadingStatus } from './components/LoadingStatus.jsx'
import { ModalContextProvider } from '@freesewing/react/context/Modal'
import { LoadingStatusContextProvider } from '@freesewing/react/context/LoadingStatus'
import { useAccount } from '../../hooks/useAccount/index.jsx'

/**
 * FreeSewing's pattern editor
 *
 * Editor is the high-level FreeSewing component
 * that provides the entire pattern editing environment.
 * This is a high-level wrapper that figures out what view to load initially,
 * and handles state for the pattern, including the view.
 *
 * @component
 * @param {object} props - All React props
 * @param {object} [props.config = {}] - A configuration object for the editor
 * @param {function} [props.setTitle = false] - A way to set the page title
 * @param {object} [props.localDesigns = {}] - A way to add local designs to the editor
 * @param {function} [props.measurementsHelpProvider = false] - A function that should return to a URL for measurements help
 */
export const Editor = ({
  config = {},
  setTitle = false,
  localDesigns = {},
  measurementHelpProvider = false,
}) => {
  /*
   * Bundle all designs
   */
  const designs = { ...collectionDesigns, ...localDesigns }

  /*
   * Ephemeral state will not be stored in the state backend
   * It is used for things like loading state and so on
   */
  const [ephemeralState, setEphemeralState] = useState({})
  const ephemeralStateUpdate = ephemeralStateUpdateMethods({
    state: ephemeralState,
    setState: setEphemeralState,
    config,
  })

  /*
   * Merge custom and default configuration
   */
  const editorConfig = mergeConfig(config)

  /*
   * The Editor state is kept in a state backend (URL)
   */
  const [state, editorStateUpdate] = useEditorState({ config: editorConfig })

  /*
   * Merge URL and ephemeral state update handlers
   */
  const update = { ...editorStateUpdate, ...ephemeralStateUpdate }

  /*
   * If state is not loaded, we return early
   * However, we cannot return before the useEffect call and we need
   * the view in the useEffect call which depends on state.
   * So, if state is not ready, we make sure view is set to false and
   * then return right after the useEffect code
   */
  const [view, extraProps] = state
    ? viewfinder({ designs, state, config: editorConfig })
    : [false, {}]

  /*
   * Title is typically kept in state by the parent component
   * so we should not call it inside the regular render but
   * in the useEffect hook instead
   */
  useEffect(() => {
    if (typeof setTitle === 'function' && state.design) {
      setTitle(`${capitalize(state.design)}${viewLabels[view] ? ' | ' + viewLabels[view].t : ''}`)
    }
  }, [setTitle, state.design, view])

  /*
   * Don't bother before state is initialized
   */
  if (!state) return <Spinner />

  /*
   * Pass this down to allow disabling features that require measurements
   */
  const { missingMeasurements = [] } = extraProps

  /*
   * Almost all editor state has a default settings, and when that is selected
   * we just unset that value in the state. This way, state holds only what is
   * customized, and it makes it a lot easier to see how a pattern was edited.
   * The big exception is the 'ui.ux' setting. If it is unset, a bunch of
   * components will not function properly. We could guard against this by passing
   * the default to all of these components, but instead, we just check that state
   * is undefined, and if so pass down the default ux value here.
   * This way, should more of these exceptions get added over time, we can use
   * the same centralized solution.
   * We also ensure that settings is always set to an empty object in case there
   * are no settings yet, as this avoids having to null-check them everywhere.
   */
  const passDownState = {
    ...state,
    _: { ...ephemeralState, missingMeasurements },
  }

  const { account } = useAccount()

  // this should be just account.control, but there was a bug where a non-logged-in user had an
  // object stored in account.control in localStorage instead of an integer
  const ux = Number.isInteger(account.control) ? account.control : 3

  /*
   * Ensure we respect the units in the user's account
   * But only if not units are set
   */
  if (!state.settings?.units && account.imperial) {
    if (passDownState.settings) passDownState.settings.units = 'imperial'
    else passDownState.settings = { units: 'imperial' }
  }

  if (state.ui?.ux === undefined) {
    passDownState.ui = { ...(state.ui || {}), ux: ux }
  }

  return (
    <div className="flex flex-row items-top">
      <div className="z-30 w-screen bg-base-100 lg:block lg:grow lg:w-full lg:h-auto lg:z-10 lg:relative lg:top-4">
        <LoadingStatus state={passDownState} update={update} />
        <ModalContextProvider>
          <LoadingStatusContextProvider>
            <View
              {...extraProps}
              {...{ view, update, designs, config: editorConfig }}
              state={passDownState}
              measurementHelpProvider={measurementHelpProvider}
            />
          </LoadingStatusContextProvider>
        </ModalContextProvider>
      </div>
    </div>
  )
}

/*
 * Helper method to figure out what view to load
 * based on the props passed in, and destructure
 * the props we need for it.
 *
 * @param (object) props - All the props
 * @param {object} props.designs - An object holding all designs
 * @param (object) props.state - React state passed down from the wrapper view
 * @param (object) props.config - The editor config
 */
const viewfinder = ({ designs, state, config }) => {
  const { settings = {} } = state // Guard against undefined settings
  /*
   * Grab Design from state and create the extra props
   */
  const { design } = state
  const Design = designs[design] || false
  const extraProps = { design, Design }

  /*
   * If no design is set, return the designs view
   */
  if (!designs[design]) return ['designs', extraProps]

  /*
   * If we have a design, do we have the measurements?
   */
  const [measurementsOk, missingMeasurements] = hasRequiredMeasurements(
    designs[design],
    settings.measurements
  )
  if (missingMeasurements) extraProps.missingMeasurements = missingMeasurements

  /*
   * Allow all views that do not require measurements before
   * we force the user to the measurements view
   */
  if (state.view && config.measurementsFreeViews.includes(state.view))
    return [state.view, extraProps]

  /*
   * Force the measurements view if measurements are missing
   */
  if (!measurementsOk) return ['measurements', extraProps]

  /*
   * If a view is set, return that
   */
  if (state.view) return [state.view, extraProps]

  /*
   * If no obvious view was found, return the view picker
   */
  return ['picker', extraProps]
}

/*
 * This creates the helper object for ephemeral state updates
 */
function ephemeralStateUpdateMethods({ state, setState, config }) {
  // A helper to keep state updates DRY
  function stateSet(path, value, prefix = false) {
    const realPath = prefix ? statePrefixPath(prefix, path) : path
    // Do not mutate the state object directly
    const newState = clone(state)
    // Update using lodash set
    set(newState, realPath, value)
    // And return the new state
    return newState
  }

  // A helper to unset state
  function stateUnset(path, prefix = false) {
    const realPath = prefix ? statePrefixPath(prefix, path) : path
    // Do not mutate the state object directly
    const newState = clone(state)
    // Update using lodash unset
    unset(newState, realPath)
    // And return the new state
    return newState
  }

  return {
    // Start loading animation
    startLoading: (id, conf = {}) =>
      stateSet(
        id,
        {
          color: 'info',
          msg: randomLoadingMessage(),
          icon: 'spinner',
          ...conf,
        },
        'loading'
      ),
    // Stop loading animation
    stopLoading: (id) => stateUnset(id, 'loading'),
    // Clear all loading
    clearLoading: () => stateSet('loading', {}),
    // Show notification
    notify: (conf, id = false) => {
      /*
       * Passing in an id allows making sure the same notification is not repeated
       * So if the id is set, and we have a loading state with that id, we just return
       */
      if (id && state.loading?.[id]) return state
      // Update state
      return stateSet(
        id ? id : Date.now(),
        {
          ...conf,
          fadeTimer: config.notifyTimeout,
        },
        'loading'
      )
    },
    // Show success notification
    notifySuccess: (msg, id = false) => {
      /*
       * Passing in an id allows making sure the same notification is not repeated
       * So if the id is set, and we have a loading state with that id, we just return
       */
      if (id && state.loading?.[id]) return state
      // Update state
      return stateSet(
        id ? id : Date.now(),
        {
          msg,
          icon: 'success',
          color: 'success',
          fadeTimer: config.notifyTimeout,
        },
        'loading'
      )
    },
    // Show failure notification
    notifyFailure: (msg, id = false) => {
      /*
       * Passing in an id allows making sure the same notification is not repeated
       * So if the id is set, and we have a loading state with that id, we just return
       */
      if (id && state.loading?.[id]) return state
      // Update state
      return stateSet(
        id ? id : Date.now(),
        {
          ...conf,
          icon: 'failure',
          color: 'error',
          fadeTimer: config.notifyTimeout,
        },
        'loading'
      )
    },
    // Fade out notification
    fadeNotify: (id) => {
      const newState = clone(state)
      newState.set(['loading', id, 'clearTimer'], 600)
      newState.set(['loading', id, 'fading'], true)
      newState.unset(['loading', id, 'fadeTimer'])
      return newState
    },
    // Clear notification
    clearNotify: (id) => stateUnset(['loading', id]),
  }
}
