/*
 * Import of all methods used by the editor
 */
import {
  defaultSa,
  defaultSamm,
  menuCoreSettingsOnlyHandler,
  menuCoreSettingsSaboolHandler,
  menuCoreSettingsSammHandler,
  menuCoreSettingsStructure,
} from './core-settings.jsx'
import { findOption, getOptionStructure, menuDesignOptionsStructure } from './design-options.jsx'
import { menuLayoutSettingsStructure } from './layout-settings.jsx'
import {
  addUndoStep,
  cloneObject,
  draft,
  flattenFlags,
  getCoreSettingUndoStepData,
  getDesignOptionUndoStepData,
  getDesignFromUrl,
  getUiPreferenceUndoStepData,
  getUndoStepData,
  getViewFromUrl,
  initialEditorState,
  menuRoundPct,
  menuValidateNumericValue,
  menuValueWasChanged,
  noop,
  notEmpty,
  objUpdate,
  sample,
  settingsValueIsCustom,
  settingsValueCustomOrDefault,
  statePrefixPath,
  stateUpdateFactory,
  stripNamespace,
  t,
  undoableObjUpdate,
} from './editor.jsx'
import {
  capitalize,
  formatDesignOptionValue,
  formatFraction128,
  formatImperial,
  formatMm,
  formatPercentage,
  round,
  roundMm,
  fractionToDecimal,
  measurementAsMm,
  measurementAsUnits,
  shortDate,
  parseDistanceInput,
} from './formatting.jsx'
import { designMeasurements, missingMeasurements } from './measurements.jsx'
import { menuUiPreferencesStructure } from './ui-preferences.jsx'

/*
 * Re-export as named exports
 */
export {
  // core-settings.mjs
  defaultSa,
  defaultSamm,
  menuCoreSettingsOnlyHandler,
  menuCoreSettingsSaboolHandler,
  menuCoreSettingsSammHandler,
  menuCoreSettingsStructure,
  // design-options.mjs
  findOption,
  getOptionStructure,
  menuDesignOptionsStructure,
  // layout-settings.mjs
  menuLayoutSettingsStructure,
  // editor.mjs
  addUndoStep,
  cloneObject,
  draft,
  flattenFlags,
  getCoreSettingUndoStepData,
  getDesignFromUrl,
  getDesignOptionUndoStepData,
  getUiPreferenceUndoStepData,
  getUndoStepData,
  getViewFromUrl,
  initialEditorState,
  menuRoundPct,
  menuValidateNumericValue,
  menuValueWasChanged,
  noop,
  notEmpty,
  objUpdate,
  sample,
  settingsValueIsCustom,
  settingsValueCustomOrDefault,
  statePrefixPath,
  stateUpdateFactory,
  stripNamespace,
  t,
  undoableObjUpdate,
  // formatting.mjs
  capitalize,
  formatDesignOptionValue,
  formatFraction128,
  formatImperial,
  formatMm,
  formatPercentage,
  round,
  roundMm,
  fractionToDecimal,
  measurementAsMm,
  measurementAsUnits,
  shortDate,
  parseDistanceInput,
  // measurements.mjs
  designMeasurements,
  missingMeasurements,
  // ui-preferences.mjs
  menuUiPreferencesStructure,
}
