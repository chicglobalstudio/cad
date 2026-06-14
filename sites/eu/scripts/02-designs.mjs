import fs from 'fs'
import { mkdir } from 'node:fs/promises'
import path from 'path'
import { designs, about, i18n } from '@freesewing/collection'
import {
  designs as designTranslations,
  optiongroups as optiongroupTranslations,
} from '../src/lib/i18n.mjs'
import {
  capitalize,
  optionsMenuStructure,
  optionType,
  orderBy,
} from '../../../packages/utils/src/index.mjs'

/*
 * If you are looking to port a design, remove it from the list below
 * and the options umbrella page will be auto-generated
 *
 * Run 'npm run prestart' to force it, or it will happen automatically
 * when you run `npm run start`
 */
const skip = []

/*
 * mkdir helper
 */
async function ensuredir(dir) {
  try {
    await mkdir(path.resolve(dir), { recursive: true })
  } catch (err) {
    // Swallor error of folder exists
    if (!err.toString().includes('already exists')) {
      console.log(err)
      process.exit(1)
    }
  }
  return true
}

/*
 * Generate option table
 */
function optionInfo(option) {
  const type = optionType(option)
  if (type === 'pct') return pctOption(option)
  if (type === 'count') return countOption(option)
  if (type === 'deg') return degOption(option)
  if (type === 'bool') return boolOption(option)
  if (type === 'list') return listOption(option)
  if (type === 'mm') return mmOption(option)

  return []
}

function pctOption(option) {
  return [
    `- Type: **Percentage**`,
    `- Default: **${option.pct}%**`,
    `- Minimum: **${option.min}%**`,
    `- Maximum: **${option.max}%**`,
  ]
}
function degOption(option) {
  return [
    ``, // Add empty line or prettier will
    `- Type: **Degrees**`,
    `- Default: **${option.deg}°**`,
    `- Minimum: **${option.min}°**`,
    `- Maximum: **${option.max}°**`,
  ]
}
function countOption(option) {
  return [
    ``, // Add empty line or prettier will
    `- Type: **Percentage**`,
    `- Default: **${option.pct}**`,
    `- Minimum: **${option.min}**`,
    `- Maximum: **${option.max}**`,
  ]
}
function listOption(option) {
  return [
    ``, // Add empty line or prettier will
    `- Type: **List**`,
    `- Default: **${option.dflt}**`,
    `- options:`,
    ...option.list.map((o) => `  - ${o}`),
  ]
}
function boolOption(option) {
  return [``, `- Type: **Boolean**`, `- Default: **${option.bool}**`]
}
function mmOption(option) {
  return [
    ``, // Add empty line or prettier will
    `- Type: **Millimeter**`,
    `- Default: **${option.mm}mm**`,
    `- Minimum: **${option.min}mm**`,
    `- Maximum: **${option.max}mm**`,
  ]
}

const designPageTemplate = (design) => `---
title: ${i18n[design].en.t}
description: ${i18n[design].en.d}
terminology: true
---

{/* This page is auto-generated. Manual changes will be lost. */}
import { PageWrapper } from 'components/Layout'
import { Link } from 'components/Link'
import { DesignInfo } from '@freesewing/react/components/Collection'
import { DesignExamples } from 'components/Examples'
import Notes from 'docs/designs/${design}/notes.mdx'

<PageWrapper title="${i18n[design].en.t}" wide>

<DesignInfo design="${design}" Link={Link} />

## Designer notes {#notes}

<Notes />

## Examples

<DesignExamples design="${design}" Link={Link} />

</PageWrapper>
`

/*
 * Generate options page for each design
 * Also create the /designs/NAME page
 */
async function generateDesignsDocs() {
  // Iterate over designs
  const routing = { pages: {}, routes: {} }
  for (const [name, design] of Object.entries(designs)) {
    // Routing for the top-level design page
    const Name = capitalize(name)
    const pathname = `mdx/designs/${name}.mdx`
    routing.pages[`DesignPage${Name}`] = pathname
    routing.routes[pathname] = `<Route path="/designs/${name}" element={<DesignPage${Name} />} />`

    // Docs
    if (!skip.includes(name)) {
      const imports = Object.keys(designs[name].patternConfig.options)
        .filter(
          (optName) => optionType(designs[name].patternConfig.options[optName]) !== 'constant'
        )
        .sort()
        .map(
          (opt) =>
            `import ${capitalize(opt.toLowerCase())} from 'mdx/docs/designs/${
              [
                ...new Set([
                  name,
                  ...Object.keys(designs[name].patternConfig.resolvedDependencies).map(
                    (dep) => dep.split('.')[0]
                  ),
                ]),
              ].find((n) =>
                fs.existsSync(
                  path.resolve(`./mdx/docs/designs/${n}/options/${opt.toLowerCase()}/index.mdx`)
                )
              ) || name
            }/options/${opt.toLowerCase()}/index.mdx'`
        )
      const start = [
        `---`,
        `title: "${designTranslations[name].t}: Design Options"`,
        `menuTitle: Design Options`,
        `---`,
        '',
        ...imports,
        '',
      ]
      const toc = []
      const content = []
      const structure = optionsMenuStructure(designs[name].patternConfig.options, {}, true)
      for (const [key, val] of Object.entries(structure)) {
        toc.push(`- [__${optiongroupTranslations[key] || key}__](#${key})`)
        content.push(`## ${optiongroupTranslations[key] || key} {#${key}}`)
        if (val.isGroup) {
          for (const [skey, sval] of Object.entries(val)) {
            if (!sval.isGroup && optionType(sval) !== 'constant') {
              toc.push(`  - [${i18n[name].en.o[skey]?.t}](#${skey.toLowerCase()})`)
              content.push(
                `### ${i18n[name].en.o[skey]?.t} {#${skey.toLowerCase()}}`,
                '',
                `**${i18n[name].en.o[skey]?.d}**`,
                ...optionInfo(sval),
                '',
                `<${capitalize(skey.toLowerCase())} />`,
                ''
              )
            } else if (sval.isGroup) {
              content.push(
                `### ${i18n[name].en.o[skey]?.t || capitalize(skey)} {#${skey.toLowerCase()}}`
              )
              for (const [sskey, ssval] of Object.entries(sval)) {
                if (!ssval.isGroup && optionType(ssval) !== 'constant') {
                  content.push(
                    `#### ${i18n[name].en.o[sskey]?.t || sskey} {#${sskey.toLowerCase()}}`,
                    '',
                    `**${i18n[name].en.o[sskey]?.d}**`,
                    ...optionInfo(ssval),
                    '',
                    `<${capitalize(sskey.toLowerCase())} />`,
                    ''
                  )
                }
              }
            }
          }
        }
        const dir = `./mdx/docs/designs/${name}/options`
        await ensuredir(dir)
        fs.writeFileSync(`${dir}/index.mdx`, [...start, '', ...toc, '', ...content].join('\n'))
      }
      fs.writeFileSync(`./mdx/designs/${name}.mdx`, designPageTemplate(name))
      // Handled by the MDX script
      //fs.writeFileSync(`./prebuild/design-routes.json`, JSON.stringify(routing, null, 2))
    }
  }
}

generateDesignsDocs()
