import fs from 'fs'
import { basename, dirname } from 'path'
import { glob } from 'glob'
import matter from 'gray-matter'
import { capitalize, orderBy } from '../../../packages/utils/src/index.mjs'

/*
 * Header to include in auto-generated files
 */
export const header = `/*
 * This file is auto-generated.
 * Any changes you make will be overwritten by the prebuild step.
 */`

async function prebuild() {
  // Load data
  //const { pages, routes, frontmatter, jargon, terminology } = await parseMdxOnDisk()

  // Write routing data to disk
  //fs.writeFileSync(`./prebuild/mdx-routes.json`, JSON.stringify({ pages, routes }, null, 2))
}

prebuild()
