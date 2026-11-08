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
  addMeasurement: true,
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
  const { Path, complete } = props

  /*
   * Don't add a banner when complete is false, unless force is true
   */
  if (!complete && !config.force) return

  /*
   * Get the list of IDs
   */
  const ids = props.store.generateMacroIds(['line', 'linemeasurement'], mc.id)

  /*
   * Draw the balanceline
   */
  if (typeof mc.d === 'undefined') mc.d = 10 * props.scale

  mc.text = 'Balance line'
  if (typeof mc.type !== 'undefined') {
    mc.text = 'Approx. ' + mc.type + ' line'
  }
  if (typeof mc.from !== 'undefined' && typeof mc.to !== 'undefined') {
    props.paths[ids.line] = new Path().move(mc.from).line(mc.to)
  } else {
    props.paths[ids.line] = mc.path.clone().unhide()
  }

  if (mc.addMeasurement) {
    if (typeof mc.measurement === 'undefined') {
      mc.measurement = props.paths[ids.line].length()
    }
    // mc.text += ' (' + props.units(mc.measurement) + ')'
    mc.text2 = '(' + props.units(mc.measurement) + ')'
    props.paths[ids.linemeasurement] = props.paths[ids.line]
      .clone()
      .attr('data-text', mc.text2)
      .attr('class', 'contrast help')
      .attr('data-text-dy', '1.2em')
      .attr('data-text-class', 'fill-contrast center')
      .attr('data-macro-id', mc.id)
  }

  const spacer = '&#160;'.repeat(mc.spaces)
  for (let i = 0; i < mc.repeat; i++) props.paths[ids.line].addText(mc.text).addText(spacer)

  props.paths[ids.line]
    .attr('class', 'contrast help')
    .attr('data-text', mc.text)
    .attr('data-text-class', 'fill-contrast center')
    .attr('data-macro-id', mc.id)
  if (!mc.noStartMarker)
    props.paths[ids.line].attributes.set('marker-start', 'url(#balancelineFrom)')
  if (!mc.noEndMarker) props.paths[ids.line].attributes.set('marker-end', 'url(#balancelineTo)')

  /*
   * Store all IDs in the store so we can remove this macro with rm variants
   */
  props.store.storeMacroIds(mc.id, { paths: ids })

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
 * Export macros
 */
export const balancelinesMacros = {
  balanceline: (config, props) => addBalanceline(config, props),
  rmBalanceline: (id, props) => removeBalanceline(id, props, 'balanceline'),
}
