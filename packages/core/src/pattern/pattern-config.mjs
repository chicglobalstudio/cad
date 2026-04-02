import { __addNonEnumProp } from '../utils.mjs'
import { getPluginName } from './pattern-plugins.mjs'

export const hidePresets = {
  HIDE_ALL: {
    self: true,
    from: true,
    after: true,
    inherited: true,
  },
  HIDE_TREE: {
    from: true,
    inherited: true,
  },
}

/////////////////
// CONSTRUCTOR //
/////////////////
/**
 * A class for handling config resolution for a Pattern
 * @class
 * @param {Pattern} pattern the pattern whose config is being handled
 */
export function PatternConfig(pattern) {
  /** @type {Pattern} the pattern whose config is being handled */
  this.pattern = pattern
  /** @type {Store} the pattern's store, for logging */
  this.store = pattern.store

  /** @type {Object} resolved plugins keyed by name */
  this.plugins = { ...(pattern.designConfig.plugins || {}) }
  /** @type {Object} resolved options keyed by name */
  this.options = { ...(pattern.designConfig.options || {}) }
  /** @type {string[]} required measurements */
  this.measurements = [...(pattern.designConfig.measurements || [])]
  /** @type {string[]} optional measurements */
  this.optionalMeasurements = [...(pattern.designConfig.optionalMeasurements || [])]
  /** @type {Object} the names of the parts that will be injected */
  this.inject = {}
  /** @type {Object} arrays of parts that are direct dependencies of the key */
  this.directDependencies = {}
  /** @type {Object} arrays of all dependencies of the key */
  this.resolvedDependencies = {}
  /** @type {Object} parts to include in the pattern */
  this.parts = {}
  /** @type {Object} which parts are hidden */
  this.partHide = {}
  /** @type {String[]} The order in which parts should be drafted */
  this.draftOrder = []

  /** @type {Object} to store the initial part configurations */
  __addNonEnumProp(this, '__rawParts', {})
  /** @type {Object} the current dependency chain during discovery, for loop detection */
  __addNonEnumProp(this, '__discoveryChain', [])

  /** @type {Object} to track when to overwrite options */
  __addNonEnumProp(this, '__mutated', {
    optionDistance: {},
    partDistance: {},
    hideDistance: {},
  })

  /** @type {Object} tracking for dependency hiding */
  __addNonEnumProp(this, '__hiding', {
    from: {},
    after: {},
    inherited: {},
    always: {},
    never: {},
  })
}

////////////////////
// PUBLIC METHODS //
////////////////////

/**
 * Validate that a part meets the requirements to be added to the pattern
 * @param  {Object} part a part configuration
 * @return {boolean}      whether the part is valid
 */
PatternConfig.prototype.isPartValid = function (part) {
  if (typeof part?.draft !== 'function') {
    this.store.log.error(`Part must have a draft() method`)
    return false
  }

  if (!part.name) {
    this.store.log.error(`Part must have a name`)
    return false
  }

  return true
}

/**
 * Chainable method to add a part to the configuration
 * @param {Object} part
 */
PatternConfig.prototype.addPart = function (part) {
  if (this.isPartValid(part)) {
    this.__discoverPart(part)
    this.__resolveDistancesAndOptions()
  }
  return this
}

/** Log the final report on part inheritance order */
PatternConfig.prototype.logPartDistances = function () {
  const priorities = {}
  for (const partName of Object.keys(this.parts)) {
    const p = this.__mutated.partDistance[partName]
    if (typeof priorities[p] === 'undefined') priorities[p] = new Set()
    priorities[p].add(partName)
  }
  for (const p of Object.keys(priorities))
    this.store.log.debug(
      `⚪️  Options priority __${p}__ : ` +
        `${[...priorities[p]].map((p) => '`' + p + '`').join(', ')}`
    )
}

/**
 * Return a configuration in the structure expected by the pattern
 * @return {Object} contains parts, plugins, measurements, options, optionalMeasurements, resolvedDependencies, directDependencies, inject, draftOrder, partHide
 */
PatternConfig.prototype.asConfig = function () {
  return {
    parts: this.parts,
    plugins: this.plugins,
    measurements: this.measurements,
    options: this.options,
    optionalMeasurements: this.optionalMeasurements,
    resolvedDependencies: this.resolvedDependencies,
    directDependencies: this.directDependencies,
    inject: this.inject,
    draftOrder: this.draftOrder,
    partHide: this.partHide,
    __mutated: this.__mutated,
  }
}

/////////////////////
// PRIVATE METHODS //
/////////////////////

PatternConfig.prototype.__discoverPart = function (part) {
  // Check for circular dependencies
  if (this.__discoveryChain.includes(part.name)) {
    throw new Error(
      `Circular dependency detected: ${this.__discoveryChain.join(' -> ')} -> ${part.name}`
    )
  }

  // If we've already discovered this part, we're done
  if (this.__rawParts[part.name]) return

  // Store the raw part
  this.__rawParts[part.name] = part

  // Add to discovery chain for loop detection in children
  this.__discoveryChain.push(part.name)

  // Discover dependencies
  const deps = []
  if (part.after) deps.push(...(Array.isArray(part.after) ? part.after : [part.after]))
  if (part.from) deps.push(...(Array.isArray(part.from) ? part.from : [part.from]))
  if (part.before) deps.push(...(Array.isArray(part.before) ? part.before : [part.before]))

  for (const dep of deps) {
    this.__discoverPart(dep)
  }

  // Remove from discovery chain
  this.__discoveryChain.pop()
}

PatternConfig.prototype.__resolveDistancesAndOptions = function () {
  // Reset everything except __rawParts
  const designConfig = this.pattern.designConfig
  this.plugins = { ...(designConfig.plugins || {}) }
  this.options = { ...(designConfig.options || {}) }
  this.measurements = [...(designConfig.measurements || [])]
  this.optionalMeasurements = [...(designConfig.optionalMeasurements || [])]
  this.inject = {}
  this.directDependencies = {}
  this.resolvedDependencies = {}
  this.parts = {}
  this.partHide = {}
  this.draftOrder = []
  this.__mutated.optionDistance = {}
  this.__mutated.partDistance = {}
  this.__mutated.hideDistance = {}
  this.__hiding = { from: {}, after: {}, inherited: {}, always: {}, never: {} }

  // Build initial graph
  for (const name in this.__rawParts) {
    this.__buildGraph(this.__rawParts[name])
  }

  // Finalize distances
  this.__resolveDistances()

  // Resolve transitive dependencies
  this.__resolveTransitiveDependencies()

  // Draft order calculation
  this.__calculateDraftOrder()

  // Resolve dependencies (hiding and inject)
  this.__resolveHidingAndInjections()

  // Apply part configurations (options, measurements, plugins) based on distances
  // Sort parts by distance descending (most ancestral/highest distance first) so overrides work correctly
  const sortedPartNames = Object.keys(this.parts).sort(
    (a, b) => this.__mutated.partDistance[b] - this.__mutated.partDistance[a]
  )

  for (const name of sortedPartNames) {
    this.__addPartConfig(this.parts[name])
  }

  // Update parent pattern config
  this.pattern.config = this.asConfig()
}

PatternConfig.prototype.__resolveTransitiveDependencies = function () {
  for (const name in this.parts) {
    this.resolvedDependencies[name] = this.__getTransitiveDependencies(name)
  }
}

PatternConfig.prototype.__getTransitiveDependencies = function (name) {
  const transitive = new Set()
  const stack = [...(this.directDependencies[name] || [])]
  while (stack.length > 0) {
    const dep = stack.pop()
    if (!transitive.has(dep)) {
      transitive.add(dep)
      if (this.directDependencies[dep]) {
        stack.push(...this.directDependencies[dep])
      }
    }
  }
  return [...transitive]
}

PatternConfig.prototype.__buildGraph = function (part) {
  if (this.parts[part.name]) return
  this.parts[part.name] = Object.freeze(part)

  // Initialize distance
  this.__mutated.partDistance[part.name] = 1

  // Recursively build dependencies
  const deps = [
    { type: 'after', val: part.after },
    { type: 'from', val: part.from },
    { type: 'before', val: part.before },
  ]
  for (const { type, val } of deps) {
    if (val) {
      const depsOfType = [].concat(val)
      for (const dep of depsOfType) {
        // Build graph relations (A depends on B means B drafted BEFORE A)
        if (type === 'from' || type === 'after') {
          // 'part' depends on 'dep'
          this.__addDependency('directDependencies', part.name, dep.name)
        } else if (type === 'before') {
          // 'dep' depends on 'part'
          this.__addDependency('directDependencies', dep.name, part.name)
        }

        // Recursively build graph for dependencies
        this.__buildGraph(dep)
      }
    }
  }
}

PatternConfig.prototype.__resolveDistances = function () {
  const partCount = Object.keys(this.parts).length
  let iterations = 0
  let changed = true
  while (changed) {
    if (iterations > partCount) {
      throw new Error('Circular dependency detected in part distances')
    }
    iterations++
    changed = false
    for (const name in this.parts) {
      const currentDist = this.__mutated.partDistance[name]
      const deps = this.directDependencies[name] || []
      for (const depName of deps) {
        // If A depends on B, B must be at least distance(A) + 1
        const proposedDist = currentDist + 1
        if (this.__mutated.partDistance[depName] < proposedDist) {
          this.__mutated.partDistance[depName] = proposedDist
          changed = true
        }
      }
    }
  }
}

PatternConfig.prototype.__resolveHidingAndInjections = function () {
  // Process from LOW to HIGH distance (specific to generic)
  const sortedPartNames = Object.keys(this.parts).sort(
    (a, b) => this.__mutated.partDistance[a] - this.__mutated.partDistance[b]
  )

  for (const name of sortedPartNames) {
    const part = this.parts[name]
    this.__resolvePartHiding(part)

    // Process direct dependencies (from, after)
    const froms = [].concat(part.from || [])
    const afters = [].concat(part.after || [])

    for (const dep of froms) {
      this.__handlePartDependencyOfType(part, dep.name, 'from')
    }
    for (const dep of afters) {
      this.__handlePartDependencyOfType(part, dep.name, 'after')
    }
  }
}

PatternConfig.prototype.__calculateDraftOrder = function () {
  // We use a topological sort to determine the draft order.
  // Standard dependencies (from, after) mean the dependency must be drafted BEFORE the part.
  // 'before' dependencies mean the part must be drafted BEFORE the dependency.

  // Create an adjacency list of what must be drafted BEFORE what
  const draftDeps = {}
  for (const name in this.parts) {
    draftDeps[name] = new Set()
    const part = this.parts[name]
    // Standard dependencies must be drafted before 'name'
    if (part.from) [].concat(part.from).forEach((d) => draftDeps[name].add(d.name))
    if (part.after) [].concat(part.after).forEach((d) => draftDeps[name].add(d.name))
    // 'name' must be drafted before anything in its 'before' list
    // (So those things must have 'name' as a draft dependency)
  }

  for (const name in this.parts) {
    const part = this.parts[name]
    if (part.before) {
      ;[].concat(part.before).forEach((d) => {
        if (draftDeps[d.name]) draftDeps[d.name].add(name)
      })
    }
  }

  const remaining = new Set(Object.keys(this.parts))
  const drafted = new Set()

  while (remaining.size > 0) {
    let added = false
    for (const name of remaining) {
      const deps = draftDeps[name]
      if ([...deps].every((d) => drafted.has(d))) {
        this.draftOrder.push(name)
        drafted.add(name)
        remaining.delete(name)
        added = true
        break
      }
    }
    if (!added) {
      throw new Error('Circular dependency or impossible draft order detected')
    }
  }
}

/**
 * Resolves/Adds a part's design configuration to the pattern config
 *
 * @private
 * @param {Part} part - The part of which to resolve the config
 * @return this
 */
PatternConfig.prototype.__addPartConfig = function (part) {
  return this.__addPartOptions(part) // add options
    .__addPartMeasurements(part, false) // add required measurements
    .__addPartMeasurements(part, true) // add optional measurements
    .__addPartPlugins(part) // add plugins
}

/**
 * Resolves/Adds a part's configured options to the global config
 *
 * @private
 * @param {Part} part - The part of which to resolve the config
 * @return {PatternConfig} this - The PatternConfig instance
 */
PatternConfig.prototype.__addPartOptions = function (part) {
  // skip empty options
  if (!part.options) return this

  // get the part's option priority
  const partDistance = this.__mutated.partDistance?.[part.name]

  // loop through options
  for (const optionName in part.options) {
    const option = part.options[optionName]
    // get the priority of this option's current registration
    const optionDistance = this.__mutated.optionDistance[optionName]

    // if it's never been registered, or it's registered at a further distance
    if (!optionDistance || optionDistance > partDistance) {
      // Keep options immutable in the pattern or risk subtle bugs
      this.options[optionName] = Object.freeze(option)
      // register the new distance
      this.__mutated.optionDistance[optionName] = partDistance
      // debug appropriately
      this.store.log.debug(
        optionDistance
          ? `🟣  __${optionName}__ option overwritten by \`${part.name}\``
          : `🔵  __${optionName}__ option loaded from part \`${part.name}\``
      )
    } else if (optionDistance === partDistance) {
      // if it's already registered at the same distance, log a warning
      this.store.log.warn(
        `🟠  __${optionName}__ option is defined in multiple parts with the same priority (distance ${partDistance}).`
      )
    }
  }

  return this
}

/**
 * Resolves/Adds a part's configured measurements to the global config
 *
 * @private
 * @param {Part} part - The part of which to resolve the config
 * @param {boolean} optional - are these measurements optional?
 * @return {PatternConfig} this - The PatternConfig instance
 */
PatternConfig.prototype.__addPartMeasurements = function (part, optional = false) {
  // which list are we drawing from?
  const listType = optional ? 'optionalMeasurements' : 'measurements'
  // if the part has measurements of this type, go through them
  if (part[listType]) {
    part[listType].forEach((m) => {
      // we need to know what lists it's already present on
      const isInReqList = this.measurements.indexOf(m) !== -1
      // if it's already registered as required, we're done here
      if (isInReqList) return

      // check if it's registered as optional
      const optInd = this.optionalMeasurements.indexOf(m)
      const isInOptList = optInd !== -1

      // if it is optional and not in the list, push it
      if (optional && !isInOptList) this.optionalMeasurements.push(m)
      // if it's not optional
      if (!optional) {
        // push it to required list
        this.measurements.push(m)

        // make sure it's not also registered as optional
        if (isInOptList) this.optionalMeasurements.splice(optInd, 1)
      }

      this.store.log.debug(
        `🟠  __${m}__ measurement is ${optional ? 'optional' : 'required'} in \`${part.name}\``
      )
    })
  }

  return this
}

/**
 * Resolves/Adds a part's configured plugins to the global config
 *
 * @private
 * @param {Part} part - The part of which to resolve the config
 * @return {PatternConfig} this - The PatternConfig instance
 */
PatternConfig.prototype.__addPartPlugins = function (part) {
  if (!part.plugins) return this

  const plugins = this.plugins
  // Side-step immutability of the part object to ensure plugins is an array
  let partPlugins = part.plugins
  if (!Array.isArray(partPlugins)) partPlugins = [partPlugins]
  // Go through list of part plugins
  for (let plugin of partPlugins) {
    const name = getPluginName(plugin)
    this.store.log.debug(
      plugin.plugin
        ? `🔌  Resolved __${name}__ conditional plugin in \`${part.name}\``
        : `🔌  Resolved __${name}__ plugin in \`${part.name}\``
    )
    // Handle [plugin, data] scenario
    if (Array.isArray(plugin)) {
      plugin = { ...plugin[0], data: plugin[1] }
    }
    if (!plugins[name]) {
      // New plugin, so we load it
      plugins[name] = plugin
      this.store.log.info(
        plugin.condition
          ? `New plugin conditionally added: \`${name}\``
          : `New plugin added: \`${name}\``
      )
    } else {
      // Existing plugin, takes some more work
      if (plugin.plugin && plugin.condition) {
        // Multiple instances of the same plugin with different conditions
        // will all be added, so we need to change the name.
        if (plugins[name]?.condition) {
          plugins[name + '_'] = plugin
          this.store.log.info(
            `Plugin \`${name}\` was conditionally added again. Renaming to ${name}_.`
          )
        } else
          this.store.log.info(
            `Plugin \`${name}\` was requested conditionally, but is already added explicitly. Not loading.`
          )
      }
      // swap from a conditional if needed
      else if (plugins[name].condition) {
        plugins[name] = plugin
        this.store.log.info(`Plugin \`${name}\` was explicitly added. Changing from conditional.`)
      }
    }
  }

  return this
}

// the two types of dependencies
const depTypes = ['from', 'after']
// the two lists of special instructions
const exceptionTypes = ['never', 'always']
/**
 * Resolve the hiding configuration of this part
 * This method does not hide dependencies,
 * but it does hide or unhide parts listed in `never` and `always` in the config
 * according to this part's options priority
 * @param   {Part} part the part whose config should be resolved
 * @private
 */
PatternConfig.prototype.__resolvePartHiding = function (part) {
  // get the config
  let hide = part.hide
  // if it's a string, get the preset by that name
  if (typeof hide === 'string') hide = hidePresets[hide]
  // no config, nothing to do
  if (!hide) return

  // add the dependency hiding instructions if they haven't already been set
  depTypes.concat('inherited').forEach((k) => {
    if (this.__hiding[k][part.name] === undefined) this.__hiding[k][part.name] = hide[k]
  })

  // get the part's option priority
  const partDistance = this.__mutated.partDistance?.[part.name]
  // get the current distances that dictate if this part should never or always be hidden
  const neverDistance = this.__hiding.never[part.name] || Infinity
  const alwaysDistance = this.__hiding.always[part.name] || Infinity

  // if the part is configured to hide, and it takes priority over other instructions, hide it
  if (hide.self && (neverDistance > partDistance || alwaysDistance <= neverDistance))
    this.partHide[part.name] = true

  // for each exception list, starting with never
  exceptionTypes.forEach((e, i) => {
    // if there are instructions for this list
    if (hide[e]) {
      // each part in the list
      hide[e].forEach((p) => {
        // get the current distance of a call to never or always hide this part
        const otherDistance = this.__hiding[exceptionTypes[Math.abs(i - 1)]][p] || Infinity

        // if a current command is less important than this one,
        if (otherDistance > partDistance) {
          const thisDistance = this.__hiding[e][p] || Infinity
          // record the new priority
          this.__hiding[e][p] = Math.min(thisDistance, partDistance)
          // hide or show the part
          this.partHide[p] = i == 1
        }
      })
    }
  })
}

/**
 * Adds a part as either a direct or a resolved dependency
 * @param   {string} dependencyList which list to add the part to, 'resolvedDependencies' or 'directDependencies'
 * @param   {string} partName           the name of the part to add the dependency to in the list
 * @param   {string} depName            the name of the dependency to add to the list
 * @private
 */
PatternConfig.prototype.__addDependency = function (dependencyList, partName, depName) {
  if (partName === depName) return this
  this[dependencyList][partName] = this[dependencyList][partName] || []

  // if it's already in the dependency list, take it out because it needs to be put on the end
  const depIndex = this[dependencyList][partName].indexOf(depName)
  if (depIndex !== -1) this[dependencyList][partName].splice(depIndex, 1)

  // put it at the end of the list
  this[dependencyList][partName].push(depName)
}

/**
 * Handle dependency-type specific config business
 * @param   {Object} part       the part to add the dependency to
 * @param   {string} depName    the name of the dependency to add
 * @param   {string} depType    the type of dependency, 'from' or 'after'
 * @private
 */
PatternConfig.prototype.__handlePartDependencyOfType = function (part, depName, depType) {
  // if this dependency should be hidden based on dependency type, and doesn't already have an instruction, hide it
  if (this.__hiding[depType][part.name] === true && this.partHide[depName] === undefined) {
    this.partHide[depName] = true
  }

  // get the part's inherited hide instructions
  const hideInherited = this.__hiding.inherited[part.name]
  // for from dependencies
  if (depType === 'from') {
    // inject the dependency into the part
    this.inject[part.name] = depName
    // hide after dependencies if inherited dependencies should hide
    this.__hiding.after[depName] = hideInherited
  }

  // for all depependency types, from and inherited are dictated by the dependendent part's policy
  this.__hiding.from[depName] = hideInherited
  this.__hiding.inherited[depName] = hideInherited
}
