import { visit } from 'unist-util-visit'
import { toString } from 'hast-util-to-string'

/*
 * This preserves the original pre content
 * by storing it in data-raw.
 * We use this so we can pre-highlight code blocks
 * but still allow copying the original code with a
 * copy-to-clipboard button.
 */
export const rehypeRawCode = () => (tree) => {
  visit(tree, 'element', (node) => {
    if (node.tagName === 'pre') node.properties.dataRaw = toString(node)
  })
}
