/*
 * This is a quick rehype plugin to add a title to code blocks
 * There are pre-existing solutions for this, but we know what
 * we want, and we do not want to load a bunch of dependencies
 * for something that's a few lines of code to implement.
 *
 * Note that we use unified anyway to render MDX, so we already
 * have unist-util-visit in the dependency tree.
 */
import { visit } from 'unist-util-visit'

export function rehypeCodeblockTitle() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'pre') return
      const code = node.children?.[0]
      if (code?.type !== 'element' || code.tagName !== 'code') return

      const meta = code.data?.meta
      const match = meta && /title=(?:"([^"]*)"|'([^']*)')/.exec(meta)
      if (!match) return

      // hast uses camelCase; this ends up as data-title in the JSX props
      node.properties.dataTitle = match[1] ?? match[2]
    })
  }
}
