/*
 * Vite configuration for FreeSewing.eu
 */

// Dependencies
import { defineConfig, transformWithEsbuild } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import { resolve as pathResolve } from 'path'
import { fileURLToPath } from 'url'
import tailwindcss from '@tailwindcss/vite'
import matter from 'gray-matter'
import { capitalize } from './lib/utils.mjs'
import { convertPopouts } from './lib/mdx.mjs'

// Remark plugins
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkSmartypants from 'remark-smartypants'

// Recma plugins
import recmaIsMDXComponent from 'recma-mdx-is-mdx-component'
import recmaFilePath from 'recma-export-filepath'

// Helper to resolve files
const __dirname = fileURLToPath(new URL('.', import.meta.url))
const resolve = (...parts) => pathResolve(__dirname, ...parts)

// Local components/hooks/context we'll create aliases for
const components = [
  'Blog',
  'Examples',
  'Layout',
  'Link',
  'Navigation',
  'Newsletter',
  'Post',
  'Showcase',
]
const hooks = ['usePath']
const context = []

// The vite config object
const config = {
  plugins: [
    // We pre-process MDX files to handle Docusaurus-specific syntax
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
        } catch (err) {
          // ignore frontmatter parse errors but log them
          console.warn('Frontmatter parse error:', id, err)
        }
        const frontmatterExport = `export const frontmatter = ${JSON.stringify(frontmatterData)}\nexport const frontMatter = frontmatter\n\n`

        // 2. Remove HTML comments (not valid in MDX; use {/* */} style)
        processed = processed.replace(/<!--[\s\S]*?-->/g, '')

        // 3. Strip Docusaurus-style heading IDs: {#some-id} or {#id) (typo)
        processed = processed.replace(/\{#[\w-]+[}\)]/g, '')

        // 4. Convert Docusaurus :::type ::: blocks to <Popout> JSX
        processed = convertPopouts(processed)

        // 5. Prepend the frontmatter export (after the YAML block so remark-frontmatter strips it)
        //    We insert it after the closing --- of the frontmatter
        const frontmatterEnd = processed.indexOf('\n---\n', 3)
        if (frontmatterEnd !== -1) {
          processed =
            processed.slice(0, frontmatterEnd + 5) +
            //frontmatterExport +
            processed.slice(frontmatterEnd + 5)
        } else {
          // FIXME: Results in double frontmatter export
          //processed = frontmatterExport + processed
        }

        return { code: processed, map: null }
      },
    },
    // MDX must come before React plugin
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm, remarkSmartypants],
        //rehypePlugins: [],
        //recmaPlugins: [recmaIsMDXComponent, recmaFilePath],
      }),
    },
    // React plugin handles .jsx/.tsx natively
    //react(),
    // Transform JSX in .js and .mjs files (org components use JSX with non-jsx extension)
    {
      name: 'jsx-in-js',
      async transform(code, id) {
        if (!/\.(js|mjs)$/.test(id) || id.includes('vite.config')) return null
        if (!code.includes('<') || !/[A-Z<]/.test(code)) return null
        return transformWithEsbuild(code, id, { loader: 'jsx' })
      },
    },
    // React for various extentions
    react({ include: /\.(jsx|js|mjs|mdx|md|tsx|ts)$/ }),
    tailwindcss(),
  ],
  resolve: {
    // Import aliases
    alias: {
      blog: resolve('./blog'),
      components: resolve('./components'),
      docs: resolve('./mdx/docs'),
      lib: resolve('./lib'),
      mdx: resolve('./mdx'),
      newsletter: resolve('./newsletter'),
      pages: resolve('./pages'),
      prebuild: resolve('./prebuild'),
      showcase: resolve('./showcase'),
      site: resolve('./'),
      //MDX components shims
      //'@theme/MDXComponents/Code': resolve(__dirname, 'src/components/mdx/code.jsx'),
      //'@theme/MDXComponents/A': resolve(__dirname, 'src/components/mdx/a.jsx'),
      //'@theme/MDXComponents/Pre': resolve(__dirname, 'src/components/mdx/pre.jsx'),
      //'@theme/MDXComponents/Details': resolve(__dirname, 'src/components/mdx/details.jsx'),
      //'@theme/MDXComponents/Heading': resolve(__dirname, 'src/components/mdx/heading.jsx'),
      //'@theme/MDXComponents/Ul': resolve(__dirname, 'src/components/mdx/ul.jsx'),
      //'@theme/MDXComponents/Li': resolve(__dirname, 'src/components/mdx/li.jsx'),
      //'@theme/MDXComponents/Img': resolve(__dirname, 'src/components/mdx/img.jsx'),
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
}

// Add import aliases for local components/hooks/context:
for (const [type, list] of Object.entries({ components, hooks, context })) {
  for (const alias of list)
    config.resolve.alias[`${type}/${alias}`] = resolve(`./${type}/${alias}/index.jsx`)
}

// Default export is the Vite config
export default defineConfig(config)
