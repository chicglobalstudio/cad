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
import { designs } from './prebuild/design-list.mjs'

// Remark plugins
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkSmartypants from 'remark-smartypants'
import { remarkHeadingId } from 'remark-custom-heading-id'

// Rehyp plugins
import rehypeMdxImportMedia from 'rehype-mdx-import-media'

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
    // We pre-process MDX files to handle legacy Docusaurus-specific syntax
    {
      name: 'docusaurus-mdx-compat',
      enforce: 'pre',
      transform(code, id) {
        if (!id.endsWith('.mdx') && !id.endsWith('.md')) return null
        let processed = code

        // Convert Docusaurus :::type ::: blocks to <Popout> JSX
        processed = convertPopouts(processed)

        return { code: processed, map: null }
      },
    },
    // MDX must come before React plugin
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [
          remarkFrontmatter,
          remarkMdxFrontmatter,
          remarkGfm,
          remarkSmartypants,
          remarkHeadingId,
        ],
        rehypePlugins: [rehypeMdxImportMedia],
        //recmaPlugins: [recmaIsMDXComponent, recmaFilePath],
        providerImportSource: '@mdx-js/react',
      }),
    },
    // React for various extentions
    react({ include: /\.(jsx|js|mjs|mdx|md|tsx|ts)$/ }),
    tailwindcss(),
  ],
  resolve: {
    dedupe: ['@mdx-js/react', 'react', 'react-dom'],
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

          // Keep each design in its own chunk
          for (const design of designs) {
            if (id.includes(`freesewing/designs/${design}`)) return `fs-design-${design}`
          }

          // Keep component groups together in their own chunks
          for (const entry of components) {
            if (id.includes(`components/${entry}`)) return `fs-euc-${entry}`
          }

          // Keep hook groups together in their own chunks
          for (const entry of hooks) {
            if (id.includes(`hooks/${entry}`)) return `fs-euh-${entry}`
          }

          // Split i18n translations - these are pure data, large, and cacheable
          if (id.includes('@freesewing/i18n') || id.includes('/packages/i18n/')) return 'fs-i18n'

          // Split @freesewing/react library internals
          if (id.includes('@freesewing/react') || id.includes('/packages/react/')) {
            // API client / backend hook - large, standalone
            if (id.includes('hooks/useBackend') || id.includes('lib/RestClient'))
              return 'fs-usebackend'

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
