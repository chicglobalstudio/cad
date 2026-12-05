/**
 * A remark plugin to generate a table of contents (toc) and
 * make it available as a named export.
 *
 * There's several toc-plugins for remark that exist, but they tend
 * to inject the toc directly into the page body.
 * We don't want that because:
 * - We want to render this differently for desktop/mobile view
 * - We want the option to keep this out of the content for search indexing,
 *   printing to PDF and so on
 *
 * So this grabs the headings of an mdx document and exposes them as a named
 * export (toc). That export holds an array with each entry structured as:
 *
 * { depth, title, id, children: [] }
 *
 *
 * To control the plugin, it takes these options:
 *
 * - name: the name of the named export (default: toc)
 * - minDepth: minumum heading depth to include (default: 2) (h1 is skipped)
 * - maxDepth: maximum heading depth to include (default: 4)
 * - flat: exports a plain array instead of a nested tree
 *
 * Note that we are using github-slugger here, because that is what is used
 * by rehype-slug, and we need to make sure the generated anchor ids match.
 */
import GithubSlugger from 'github-slugger'
import { toString } from 'mdast-util-to-string'
import { visit } from 'unist-util-visit'
import { valueToEstree } from 'estree-util-value-to-estree'

export function remarkMdxToc(options = {}) {
  const {
    name = 'toc', // Name of the export
    minDepth = 2, // Ignore h1 by default (usually the page title)
    maxDepth = 4, // FIXME: Perhaps we should go a bit deeper by default?
    flat = false, // true: plain array instead of a nested tree
  } = options

  return function transformer(tree) {
    const slugger = new GithubSlugger()
    const headings = []

    visit(tree, 'heading', (node) => {
      const title = toString(node)
      // Always slug every heading, so duplicates get the same suffixes
      // (-1, -2, …) that rehype-slug will assign
      const id = node.data?.hProperties?.id ?? slugger.slug(title)
      if (node.depth < minDepth || node.depth > maxDepth) return
      headings.push({ depth: node.depth, title, id, children: [] })
    })

    const toc = flat ? headings.map(({ children, ...h }) => h) : nest(headings)

    tree.children.unshift({
      type: 'mdxjsEsm',
      value: '',
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [
            {
              type: 'ExportNamedDeclaration',
              specifiers: [],
              source: null,
              declaration: {
                type: 'VariableDeclaration',
                kind: 'const',
                declarations: [
                  {
                    type: 'VariableDeclarator',
                    id: { type: 'Identifier', name },
                    init: valueToEstree(toc),
                  },
                ],
              },
            },
          ],
        },
      },
    })
  }
}

/*
 * Turns a flat list of headings into a tree
 * This allows skipped levels (h4 under h2 is just a child)
 */
function nest(headings) {
  const root = { depth: 0, children: [] }
  const stack = [root]
  for (const heading of headings) {
    while (stack.length > 1 && stack.at(-1).depth >= heading.depth) stack.pop()
    stack.at(-1).children.push(heading)
    stack.push(heading)
  }
  return root.children
}
