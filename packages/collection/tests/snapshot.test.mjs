import { expect } from 'chai'
import { designs } from '../src/index.mjs'
import yaml from 'js-yaml'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const snapshotFile = path.join(__dirname, 'designs-snapshot.json')

describe('Design snapshots', () => {
  it('should match the design patternConfig snapshot', () => {
    const snapshotData = {}

    // Sort designs by name for consistent output
    const sortedDesignNames = Object.keys(designs).sort()

    for (const name of sortedDesignNames) {
      const design = designs[name]
      const config = design.patternConfig

      // Sort options alphabetically
      const sortedOptions = {}
      if (config.options) {
        Object.keys(config.options)
          .sort()
          .forEach((key) => {
            sortedOptions[key] = config.options[key]
          })
      }

      // Sort measurements alphabetically
      const sortedMeasurements = config.measurements ? [...config.measurements].sort() : []
      const sortedOptionalMeasurements = config.optionalMeasurements
        ? [...config.optionalMeasurements].sort()
        : []

      snapshotData[name] = {
        options: sortedOptions,
        measurements: sortedMeasurements,
        optionalMeasurements: sortedOptionalMeasurements,
        // parts list sorted by draft order
        parts: config.draftOrder,
      }
    }

    const yamlOutput = JSON.stringify(
      snapshotData,
      (key, value) => {
        if (typeof value === 'function') return '[Function]'
        return value
      },
      2
    )

    if (!fs.existsSync(snapshotFile) || process.env.UPDATE_SNAPSHOTS) {
      fs.writeFileSync(snapshotFile, yamlOutput)
      console.log(`Snapshot updated: ${snapshotFile}`)
    } else {
      const existingSnapshot = fs.readFileSync(snapshotFile, 'utf8')
      expect(yamlOutput, 'Snapshots do not match. Run with UPDATE_SNAPSHOTS=1 to update.').to.equal(
        existingSnapshot
      )
    }
  })
})
