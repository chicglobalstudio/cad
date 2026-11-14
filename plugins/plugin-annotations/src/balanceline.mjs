import { Snippet } from '@freesewing/core'
import { measurements } from '../../../packages/config/src/measurements.mjs'

// Export defs
export const balancelineDefs = [
  {
    name: 'balancelineFrom',
    def: (scale) => `
<marker orient="auto" refY="0" refX="0" id="balancelineFrom" style="overflow:visible;" markerWidth="12" markerHeight="8">
	<path class="contrast fill-contrast" d="M 0,0 L 12,-4 C 10,-2 10,2 12,4 z" transform="scale(${scale})"/>
</marker>`,
  },
  {
    name: 'balancelineTo',
    def: (scale) => `
<marker orient="auto" refY="0" refX="0" id="balancelineTo" style="overflow:visible;" markerWidth="12" markerHeight="8">
	<path class="contrast fill-contrast" d="M 0,0 L -12,-4 C -10,-2 -10,2  -12,4 z" transform="scale(${scale})"/>
</marker>`,
  },

  /*
   * SVG def for custom Snippet
   */
  {
    name: 'balancelineMark',
    def: (scale) => `
<g id="balancelineMark" transform="scale(${scale})">
  <path d="M -3.5 0 L -0.8 0 M 0.8 0 L 3.5 0 M 0 -3.5 L 0 -0.8 M 0 0.8 L 0 3.5" class="contrast"></path>
  <circle cy="0" cx="0" r="2.8" class="contrast"></circle>
</g>`,
  },
]

/*
 * Defaults for these macros
 */
const macroDefaults = {
  text: false,
  noStartMarker: true,
  noEndMarker: true,
  addDimension: true,
  measurementFrom: 'from',
  measurement: 0,
  repeat: 10,
  spaces: 12,
  classes: {
    line: 'contrast help',
    leaders: 'contrast dotted',
    text: 'fill-contrast center',
  },
}

/*
 * This method handles the balanceline macro
 */
const addBalanceline = (config, props) => {
  /*
   * Merge macro defaults with user-provided config to create the macro config (mc)
   */
  const mc = {
    ...macroDefaults,
    id: 'balanceline',
    ...config,
    classes: macroDefaults.classes,
  }
  if (config.classes) mc.classes = { ...mc.classes, ...config.classes }
  const { Path, complete, snippets, Snippet, log } = props

  /*
   * Don't add a banner when complete is false, unless force is true
   */
  if (!complete && !config.force) return

  /*
   * Check required parameters
   */
  if (!(mc.path instanceof Object || (mc.from instanceof Object && mc.to instanceof Object))) {
    log.warn(
      ` macro \`balanceline\` called with \`path\` is not a \`Path\` object, or \`from\` and \`to\` are not \`Point\` objects`
    )
    return null
  }

  /*
   * Get the list of IDs
   */
  const ids = props.store.generateMacroIds(['line', 'linedimension', 'snippet1', 'snippet2'], mc.id)
  const sids = props.store.generateMacroIds(['snippet1', 'snippet2'], mc.id)

  /*
   * Create the display text
   */
  mc.text = 'Balance line'
  if (typeof mc.type !== 'undefined') {
    mc.text = 'Approx. ' + mc.type + ' line'
  }

  /*
   * Create the path for the balanceline
   */
  if (typeof mc.from !== 'undefined' && typeof mc.to !== 'undefined') {
    props.paths[ids.line] = new Path().move(mc.from).line(mc.to)
  } else {
    props.paths[ids.line] = mc.path.clone().unhide()
  }

  /*
   * Check and add the dimension if wanted
   * Dimension is added below the current line, using a hidden path
   */
  if (mc.addDimension) {
    if (typeof mc.dimension === 'undefined') {
      mc.dimension = props.paths[ids.line].length()
    }
    mc.text2 = '(' + props.units(mc.dimension) + ')'
    props.paths[ids.linedimension] = props.paths[ids.line]
      .clone()
      .attr('data-text', mc.text2)
      .attr('class', 'hidden')
      .attr('data-text-dy', '1.2em')
      .attr('data-text-class', 'fill-contrast center')
      .attr('data-macro-id', mc.id)
  }

  /*
   * Identical to the banner macro
   */
  const spacer = '&#160;'.repeat(mc.spaces)
  for (let i = 0; i < mc.repeat; i++) props.paths[ids.line].addText(mc.text).addText(spacer)

  /*
   * Add the text and other attributes
   */
  props.paths[ids.line]
    .attr('class', 'contrast help')
    // .attr('data-text', mc.text)
    .attr('data-text-class', 'fill-contrast center')
    .attr('data-macro-id', mc.id)
  if (!mc.noStartMarker)
    props.paths[ids.line].attributes.set('marker-start', 'url(#balancelineFrom)')
  if (!mc.noEndMarker) props.paths[ids.line].attributes.set('marker-end', 'url(#balancelineTo)')

  /*
   * Add the measurement Snippets
   */
  if (mc.measurement != 0) {
    let mPoint1, mPoint2
    if (typeof mc.from !== 'undefined' && typeof mc.to !== 'undefined') {
      mPoint1 = mc.from
      mPoint2 = mc.to
      switch (mc.measurementFrom) {
        case 'to':
          mPoint1 = mc.to.shiftTowards(mc.from, mc.measurement)
          break
        case 'center':
          mPoint1 = mc.to
            .shiftFractionTowards(mc.from, 0.5)
            .shiftTowards(mc.from, mc.measurement / 2)
          mPoint2 = mc.to.shiftFractionTowards(mc.from, 0.5).shiftTowards(mc.to, mc.measurement / 2)
          break
        default:
          mPoint2 = mc.from.shiftTowards(mc.to, mc.measurement)
          break
      }
    } else {
      mPoint1 = mc.path.start()
      mPoint2 = mc.path.end()
      if (mc.measurement < mc.path.length()) {
        switch (mc.measurementFrom) {
          case 'to':
            mPoint1 = mc.path.shiftAlong(mc.path.length() - mc.measurement)
            break
          case 'center':
            mPoint1 = mc.path.shiftAlong(mc.path.length() / 2 - mc.measurement / 2)
            mPoint2 = mc.path.shiftAlong(mc.path.length() / 2 + mc.measurement / 2)
            break
          default:
            mPoint2 = mc.path.shiftAlong(mc.measurement)
            break
        }
      } else {
        switch (mc.measurementFrom) {
          case 'to':
            mPoint1 = mPoint1.shift(
              mc.path.shiftAlong(0.25).angle(mc.path.start()),
              mc.measurement - mc.path.length()
            )
            break
          case 'center':
            mPoint1 = mPoint1.shift(
              mc.path.shiftAlong(0.25).angle(mc.path.start()),
              (mc.measurement - mc.path.length()) / 2
            )
            mPoint2 = mPoint2.shift(
              mc.path.shiftAlong(mc.path.length() - 0.25).angle(mc.path.end()),
              (mc.measurement - mc.path.length()) / 2
            )
            break
          default:
            mPoint2 = mPoint2.shift(
              mc.path.shiftAlong(mc.path.length() - 0.25).angle(mc.path.end()),
              mc.measurement - mc.path.length()
            )
            break
        }
      }
    }
    if (mPoint1) snippets[sids.snippet1] = new Snippet('balancelineMark', mPoint1)
    if (mPoint2) snippets[sids.snippet2] = new Snippet('balancelineMark', mPoint2)
  }

  /*
   * Store all IDs in the store so we can remove this macro with rm variants
   */
  props.store.storeMacroIds(mc.id, { paths: ids, snippets: sids })

  /*
   * Returning ids is a best practice for FreeSewing macros
   */
  return props.store.getMacroIds(mc.id)
}

/*
 * This method handles the 'remove' part for the macro
 */
const removeBalanceline = function (id, { store, part }, type) {
  return store.removeMacroNodes(id, type, part)
}

/*
 * This method removes all balancelines
 */
const removeAllBalancelines = function ({ store, part }) {
  // Get all macro IDs of the given type
  const ids = store.get(['parts', part.name, 'macros', 'balanceline', 'ids'], {})
  for (const id in ids) {store.removeMacroNodes(id, 'balanceline', part)}
}

/*
 * Export macros
 */
export const balancelinesMacros = {
  balanceline: (config, props) => addBalanceline(config, props),
  rmBalanceline: (id, props) => removeBalanceline(id, props, 'balanceline'),
  rmaBalanceline: (config, props) => removeAllBalancelines(props),
}
