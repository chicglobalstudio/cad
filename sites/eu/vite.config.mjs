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
  'Mdx',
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
        providerImportSource: '@mdx-js/react',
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
      //include: ['react', 'react-dom', 'react-router'],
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
    // Warn at 1.5 MB as the bundle is sizable
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // We control chunking here for the best results
        manualChunks(id) {
          // Split larger libraries into their own chunks
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/'))
            return 'react'
          if (id.includes('node_modules/react-router/')) return 'router'
          if (id.includes('node_modules/echarts')) return 'echarts'
          if (id.includes('node_modules/@tanstack/react-query/')) return 'query'

          // Keep component groups together in their own chunks
          for (const entry of components) {
            if (id.includes(`components/${entry}`)) return entry.toLowerCase()
          }

          // Keep hook groups together in their own chunks
          for (const entry of hooks) {
            if (id.includes(`hooks/${entry}`)) return entry.toLowerCase()
          }

          // Split i18n translations - these are pure data, large, and cacheable
          if (id.includes('@freesewing/i18n') || id.includes('/packages/i18n/')) return 'fs-i18n'

          // Split @freesewing/react library internals
          if (id.includes('@freesewing/react') || id.includes('/packages/react/')) {
            // API client / backend hook - large, standalone
            if (id.includes('hooks/useBackend') || id.includes('lib/RestClient'))
              return 'fs-backend'

            // Context providers
            if (id.includes('/context/')) return 'fs-context'

            // Remaining hooks
            if (id.includes('/hooks/')) return 'fs-hooks'

            // Heavy/optional components that are rarely needed together
            if (id.includes('components/Editor')) return 'fs-editor'
            if (id.includes('components/Admin')) return 'fs-admin'
            if (id.includes('components/DiffViewer')) return 'fs-diff'
            // probably already split via echarts node_module
            if (id.includes('components/Echart')) return 'fs-echart'

            // Split components further
            if (id.includes('/packages/react/components/')) {
              return `fs-` + id.split('/packages/react/components/').pop().split('/')[0]
            }

            // Everything else from the package goes to a shared base chunk
            return 'fs-react'
          }
        },
      },
    },
  },
}

// Add import aliases for local components/hooks/context:
for (const [type, list] of Object.entries({ components, hooks, context })) {
  for (const alias of list)
    config.resolve.alias[`${type}/${alias}`] = resolve(`./${type}/${alias}/index.jsx`)
}

// Default export is the Vite config
export default defineConfig(config)
