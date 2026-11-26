// Dependencies
import React from 'react'
import { defaultConfig } from '../config/index.jsx'
import { round, formatMm, randomLoadingMessage } from '@freesewing/utils'
import { formatDesignOptionValue, menuCoreSettingsStructure, fractionToDecimal } from './index.jsx'
import { menuUiPreferencesStructure } from './ui-preferences.jsx'
import { i18n } from '@freesewing/collection'
import { i18n as pluginI18n } from '@freesewing/core-plugins'
// Components
import {
  ErrorIcon,
  MeasurementsIcon,
  OptionsIcon,
  SettingsIcon,
  UiIcon,
} from '@freesewing/react/components/Icon'
import { HtmlSpan } from '../components/HtmlSpan.jsx'

/*
 * This method drafts the pattern
 *
 * @param {function} Design - The Design constructor
 * @param {object} settings - The settings for the pattern
 * @param {array} plugins - Any (extra) plugins to load into the pattern
 * @return {object} data - The drafted pattern, along with errors and failure data
 */
export function draft(Design, settings, plugins = [], pluginsHook = false) {
  const pattern = new Design(settings)
  for (const plugin of plugins) pattern.use(plugin)
  if (pluginsHook) pluginsHook(pattern)
  const data = {
    // The pattern
    pattern,
    // Any errors logged by the pattern
    errors: [],
    // If the pattern fails to draft, this will hold the error
    failure: false,
  }
  // Draft the pattern or die trying
  try {
    data.pattern.draft()
    data.errors.push(...data.pattern.store.logs.error)
    for (const store of data.pattern.setStores) data.errors.push(...store.logs.error)
  } catch (error) {
    data.failure = error
  }

  return data
}

/*
 * This method samples a pattern option
 *
 * @param {function} Design - The Design constructor
 * @param {object} settings - The settings for the pattern
 * @param {array} plugins - Any (extra) plugins to load into the pattern
 * @return {object} data - The drafted pattern, along with errors and failure data
 */
export function sample(Design, settings, plugins = []) {
  const pattern = new Design(settings)
  for (const plugin of plugins) pattern.use(plugin)
  const data = {
    // The pattern
    pattern,
    // Any errors logged by the pattern
    errors: [],
    // If the pattern fails to draft, this will hold the error
    failure: false,
  }
  // Draft the pattern or die trying
  try {
    data.pattern.sample()
    data.errors.push(...data.pattern.store.logs.error)
    for (const store of data.pattern.setStores) data.errors.push(...store.logs.error)
  } catch (error) {
    data.failure = error
  }

  return data
}

export function flattenFlags(flags) {
  const all = {}
  for (const type of defaultConfig.flagTypes) {
    let i = 0
    if (flags[type]) {
      for (const flag of Object.values(flags[type])) {
        i++
        all[`${type}-${i}`] = { ...flag, type }
      }
    }
  }

  return all
}

/*
 * round a value to the correct number of decimal places to display all supplied digits after multiplication
 * this is a workaround for floating point errors
 * examples:
 * roundPct(0.72, 100) === 72
 * roundPct(7.5, 0.01) === 0.075
 * roundPct(7.50, 0.01) === 0.0750
 * @param  {Number} num the number to be operated on
 * @param  {Number} factor the number to multiply by
 * @return {Number}     the given num multiplied by the factor, rounded appropriately
 */
export function menuRoundPct(num, factor) {
  // stringify
  const str = '' + num
  // get the index of the decimal point in the number
  const decimalIndex = str.indexOf('.')
  // get the number of places the factor moves the decimal point
  const factorPlaces = factor > 0 ? Math.ceil(Math.log10(factor)) : Math.floor(Math.log10(factor))
  // the number of places needed is the number of digits that exist after the decimal minus the number of places the decimal point is being moved
  const numPlaces = Math.max(0, str.length - (decimalIndex + factorPlaces))
  return round(num * factor, numPlaces)
}

const menuNumericInputMatcher = /^-?[0-9]*[.,eE]?[0-9]+$/ // match a single decimal separator
const menuFractionInputMatcher = /^-?[0-9]*(\s?[0-9]+\/|[.,eE])?[0-9]+$/ // match a single decimal separator or fraction

/**
 * Validate and parse a value that should be a number
 * @param  {any}  val            the value to validate
 * @param  {Boolean} allowFractions should fractions be considered valid input?
 * @param  {Number}  min            the minimum allowable value
 * @param  {Number}  max            the maximum allowable value
 * @return {null|false|Number}      null if the value is empty,
 *                                  false if the value is invalid,
 *                                  or the value parsed to a number if it is valid
 */
export function menuValidateNumericValue(
  val,
  allowFractions = true,
  min = -Infinity,
  max = Infinity
) {
  // if it's empty, we're neutral
  if (typeof val === 'undefined' || val === '') return null

  // make sure it's a string
  val = ('' + val).trim()

  // get the appropriate match pattern and check for a match
  const matchPattern = allowFractions ? menuFractionInputMatcher : menuNumericInputMatcher
  if (!val.match(matchPattern)) return false

  // replace comma with period
  const parsedVal = val.replace(',', '.')
  // if fractions are allowed, parse for fractions, otherwise use the number as a value
  const useVal = allowFractions ? fractionToDecimal(parsedVal) : parsedVal

  // check that it's a number and it's in the range
  if (isNaN(useVal) || useVal > max || useVal < min) return false

  // all checks passed. return the parsed value
  return useVal
}

/**
 * Check to see if a value is different from its default
 * @param {Number|String|Boolean} current the current value
 * @param {Object} config  configuration containing a dflt key
 * @return {Boolean}         was the value changed?
 */
export function menuValueWasChanged(current, config) {
  if (typeof current === 'undefined') return false
  if (current == config.dflt) return false

  return true
}

/*
 * Helper method to strip a namespace: prefix from a string
 *
 * @param {string} key
 * @return {string} keyWithoutNamespace
 */
export function stripNamespace(key) {
  const pos = `${key}`.indexOf(':')

  return pos === -1 ? key : key.slice(pos + 1)
}

/**
 * This method does nothing. It is used to disable certain methods
 * that need to be passed it to work
 *
 * @return {null} null - null
 */
export function noop() {
  return null
}

/*
 * A method that check that a value is not empty
 */
export function notEmpty(value) {
  return String(value).length > 0
}

/*
 * A translation fallback method in case none is passed in
 *
 * @param {string} key - The input
 * @return {string} key - The input is returned
 */
export function t(key) {
  return Array.isArray(key) ? key[0] : key
}

export function settingsValueIsCustom(val, dflt) {
  return typeof val === 'undefined' || val === '__UNSET__' || val === dflt ? false : true
}

export function settingsValueCustomOrDefault(val, dflt) {
  return typeof val === 'undefined' || val === '__UNSET__' || val === dflt ? dflt : val
}
