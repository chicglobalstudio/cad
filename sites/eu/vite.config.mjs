import { defineConfig, transformWithEsbuild } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import tailwindcss from '@tailwindcss/vite'
import remarkFrontmatter from 'remark-frontmatter'
import remarkSmartypants from 'remark-smartypants'
import matter from 'gray-matter'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

/**
 * Convert Docusaurus :::type [title]\n content \n::: to <Admonition> JSX
 */
function convertAdmonitions(code) {
  const lines = code.split('\n')
  const result = []
  const stack = [] // track nesting

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const openMatch = line.match(/^:::([\w-]+)\s*(.*)$/)

    if (openMatch) {
      const type = openMatch[1]
      const title = openMatch[2].trim()
      const titleAttr = title ? ` title={${JSON.stringify(title)}}` : ''
      stack.push(type)
      result.push(`<Admonition type="${type}"${titleAttr}>`, '')
      continue
    }

    if (stack.length > 0 && line.trim() === ':::') {
      stack.pop()
      result.push('', '</Admonition>')
      continue
    }

    result.push(line)
  }

  // Close any unclosed admonitions
  while (stack.length > 0) {
    stack.pop()
    result.push('', '</Admonition>')
  }

  return result.join('\n')
}

export default defineConfig({
  plugins: [
    // Pre-process MDX files to handle Docusaurus-specific syntax
    {
      name: 'docusaurus-mdx-compat',
      enforce: 'pre',
      transform(code, id) {
        if (!id.endsWith('.mdx') && !id.endsWith('.md')) return null
        let processed = code

        // 1. Extract frontmatter using gray-matter (more lenient than strict yaml)
        //    and inject it as an ESM export so components can access it
        let frontmatterData = {}
        try {
          const parsed = matter(processed)
          frontmatterData = parsed.data || {}
        } catch {
          // ignore frontmatter parse errors
        }
        const frontmatterExport = `export const frontmatter = ${JSON.stringify(frontmatterData)}\nexport const frontMatter = frontmatter\n\n`

        // 2. Remove HTML comments (not valid in MDX; use {/* */} style)
        processed = processed.replace(/<!--[\s\S]*?-->/g, '')

        // 3. Strip Docusaurus-style heading IDs: {#some-id} or {#id) (typo)
        processed = processed.replace(/\{#[\w-]+[}\)]/g, '')

        // 4. Convert Docusaurus :::type ::: admonition blocks to <Admonition> JSX
        processed = convertAdmonitions(processed)

        // 5. Prepend the frontmatter export (after the YAML block so remark-frontmatter strips it)
        //    We insert it after the closing --- of the frontmatter
        const frontmatterEnd = processed.indexOf('\n---\n', 3)
        if (frontmatterEnd !== -1) {
          processed =
            processed.slice(0, frontmatterEnd + 5) +
            frontmatterExport +
            processed.slice(frontmatterEnd + 5)
        } else {
          processed = frontmatterExport + processed
        }

        return { code: processed, map: null }
      },
    },
    // MDX must come before React plugin
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkFrontmatter, [remarkSmartypants, { dashes: 'oldschool' }]],
      }),
    },
    // Transform JSX in .js and .mjs files (org components use JSX with non-jsx extension)
    {
      name: 'jsx-in-js',
      async transform(code, id) {
        if (!/\.(js|mjs)$/.test(id) || id.includes('vite.config')) return null
        if (!code.includes('<') || !/[A-Z<]/.test(code)) return null
        return transformWithEsbuild(code, id, { loader: 'jsx' })
      },
    },
    react({ include: /\.(jsx|js|mjs|mdx|md|tsx|ts)$/ }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Site alias
      '@site': resolve(__dirname, '.'),
      // MDX alias
      '@mdx': resolve(__dirname, 'mdx'),
      // Docs alias
      '@docs': resolve(__dirname, 'mdx/docs'),
      // Local components
      '@components': resolve(__dirname, 'src/components'),
      // Link
      '@components/Link': resolve(__dirname, 'src/components/Link/index.jsx'),
      // Docusaurus shims
      //'@docusaurus/Link': resolve(__dirname, 'src/shims/docusaurus-link.jsx'),
      //'@docusaurus/useDocusaurusContext': resolve(__dirname, 'src/shims/use-docusaurus-context.mjs'),
      //'@docusaurus/router': resolve(__dirname, 'src/shims/docusaurus-router.mjs'),
      //'@theme/Layout': resolve(__dirname, 'src/shims/docusaurus-layout.jsx'),
      //'@theme/Tabs': resolve(__dirname, 'src/components/tabs.jsx'),
      //'@theme/TabItem': resolve(__dirname, 'src/components/tab-item.jsx'),
      //'@theme/Admonition': resolve(__dirname, 'src/components/admonition.jsx'),
      '@theme/Mermaid': resolve(__dirname, 'src/components/mermaid.jsx'),
      '@theme/DocCardList': resolve(__dirname, 'src/shims/docusaurus-doc-card-list.jsx'),
      '@docusaurus/ExecutionEnvironment': resolve(
        __dirname,
        'src/shims/docusaurus-execution-environment.mjs'
      ),
      '@docusaurus/theme-common': resolve(__dirname, 'src/shims/docusaurus-theme-common.mjs'),
      '@freesewing/react/components/Account': resolve(__dirname, 'src/shims/account.mjs'),
      // MDX components shims
      '@theme/MDXComponents/Code': resolve(__dirname, 'src/components/mdx/code.jsx'),
      '@theme/MDXComponents/A': resolve(__dirname, 'src/components/mdx/a.jsx'),
      '@theme/MDXComponents/Pre': resolve(__dirname, 'src/components/mdx/pre.jsx'),
      '@theme/MDXComponents/Details': resolve(__dirname, 'src/components/mdx/details.jsx'),
      '@theme/MDXComponents/Heading': resolve(__dirname, 'src/components/mdx/heading.jsx'),
      '@theme/MDXComponents/Ul': resolve(__dirname, 'src/components/mdx/ul.jsx'),
      '@theme/MDXComponents/Li': resolve(__dirname, 'src/components/mdx/li.jsx'),
      '@theme/MDXComponents/Img': resolve(__dirname, 'src/components/mdx/img.jsx'),
    },
    // Follow symlinks
    preserveSymlinks: false,
  },
  esbuild: {
    // Transform .mjs files with JSX support (needed for @freesewing/react packages)
    include: /\.(js|jsx|ts|tsx|mjs)$/,
    loader: 'jsx',
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.mjs': 'jsx',
        '.js': 'jsx',
      },
    },
  },
  server: {
    port: 3000,
    fs: {
      // Allow serving files from the monorepo
      allow: ['..'],
    },
  },
  build: {
    outDir: 'build',
  },
})
