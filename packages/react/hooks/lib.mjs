/*
 * The useLocalStorageState handler by default uses JSON as serializer.
 * When storing a plain string, this results in a quoted string being stored
 * which in practice will cause problems because when that value is read back out
 * it includes the quotes and requires a JSON.parse() pass.
 *
 * Since that is a bit of a footgun, we use this serializer object that doesn't
 * serialize at all, but stores that value as-is.
 *
 * Obviously, you should only use this on scalar values, hence the name.
 */
export const scalarSerializer = {
  stringify: (val) => val,
  parse: (val) => val,
}
