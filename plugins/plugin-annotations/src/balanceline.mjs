// import { Path } from "glob"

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
]

/*
 * Defaults for these macros
 */
const macroDefaults = {
  text: false,
  noStartMarker: false,
  noEndMarker: false,
  classes: {
    line: 'contrast help',
    leaders: 'contrast dotted',
    text: 'fill-contrast center',
  },
}

// /*
//  * Low-level method to draw a leader
//  */
// function drawLeader({ paths, Path }, from, to, id) {
//   paths[id] = new Path().move(from).line(to).attr('class', 'contrast dotted')
// }

/*
 * This method handles all balanceline macros
 */
const addBalanceline = (config, props) => {
  console.log('bal')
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

  console.log(JSON.parse(JSON.stringify(mc)))
  /*
   * Get the list of IDs
   */
  const ids = props.store.generateMacroIds(['line', 'from', 'to'], mc.id)

  /*
   * Draw the balanceline
   */
  if (typeof mc.d === 'undefined') mc.d = 10 * props.scale

  let text = 'Balance line'
  if (typeof mc.type !== 'undefined') {
    text = 'Approx. ' + mc.type + ' line'
  }
  if (typeof mc.from !== 'undefined' && typeof mc.to !== 'undefined') {
    mc.line = new Path().move(from).line(to)
  } else {
    mc.line = mc.path.clone()
  }
  if (mc.addMeasurement) {
    let measurement = mc.measurement
    if (typeof measurement === 'undefined') {
      // if (typeof mc.from === 'undefined' || typeof mc.to === 'undefined') {
      measurement = mc.line.length()
      // } else {
      //   measurement = mc.from.dist(mc.to)
      // }
    }
    text += ' (' + units(measurement) + ')'
  }
  // props.paths[ids.line] = mc.line.attr('class', mc.classes.line).addText(text)
  // if (!mc.noStartMarker)
  //   props.paths[ids.line].attributes.set('marker-start', 'url(#balancelineFrom)')
  // if (!mc.noEndMarker) props.paths[ids.line].attributes.set('marker-end', 'url(#balancelineTo)')
  // drawLeader(props, mc.line.start(), props.paths[ids.line].start(), ids.from)
  // drawLeader(props, mc.line.end(), props.paths[ids.line].end(), ids.to)

  // /*
  //  * Store all IDs in the store so we can remove this macro with rm variants
  //  */
  // props.store.storeMacroIds(mc.id, { paths: ids })

  /*
   * Returning ids is a best practice for FreeSewing macros
   */
  return props.store.getMacroIds(mc.id)
}

/*
 * This method handles the 'remove' part for all macros
 */
const removeBalanceline = function (id = macroDefaults.id, { store, part }) {
  return store.removeMacroNodes(id, part)
}

/*
 * Export macros
 */
export const balancelinesMacros = {
  balanceline: (config, props) => addBalanceline(config, props),
  rmbalanceline: (id) => removeBalanceline(id),
}
