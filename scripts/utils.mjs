/**
 * A method to capitalize a string
 *
 * Copied from packages/utils/src/index.mjs
 * This is not very DRY, but importing from the package means we need to have
 * all dependencies ready to even run the reconfigure scripts.
 *
 * So this file is a way to import this in an environment where module resolution
 * or dependencies are not ready yet or cannot be resolved.
 *
 * @param {string} string - The input string
 * @return {string} String - The input string capitalized (first letter only)
 */
export function capitalize(string) {
  return typeof string === 'string' ? string.charAt(0).toUpperCase() + string.slice(1) : ''
}
