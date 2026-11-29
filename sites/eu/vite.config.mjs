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
const site = {
  components: [
    'AddShowcase',
    'Blog',
    'Examples',
    'Layout',
    'Link',
    'Mdx',
    'Moderator',
    'Navigation',
    'Newsletter',
    'Post',
    'Showcase',
    'ShowcaseStatus',
  ],
  hooks: ['usePath'],
  context: [],
}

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
    // React for JSX/MDX content
    react({ include: /\.(jsx|mdx)$/ }),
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
  server: {
    port: 3000,
    fs: {
      // Allow serving files from the monorepo
      allow: ['../..'],
    },
  },
  build: {
    outDir: 'build',
    reportCompressedSize: false,
    // Warn at 1.5 MB as the bundle is sizable
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // We control chunking here for the best results
        manualChunks(id) {
          if (id.includes('css')) console.log(id)
          // Split larger libraries into their own chunks
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/'))
            return 'react'
          if (id.includes('node_modules/react-router/')) return 'router'
          if (id.includes('node_modules/echarts')) return 'echarts'
          if (id.includes('node_modules/@tanstack/react-query/')) return 'query'

          // Split i18n translations - these are pure data, large, and cacheable
          if (id.includes('@freesewing/i18n') || id.includes('/packages/i18n/')) return 'fs-i18n'

          // Keep each design in its own chunk
          for (const design of designs) {
            if (id.includes(`freesewing/designs/${design}`)) return `fs-design-${design}`
          }

          // Split @freesewing/react library internals
          if (id.includes('@freesewing/react') || id.includes('/packages/react/')) {
            for (const type of ['components', 'context', 'hooks', 'lib']) {
              // Split per family
              if (id.includes(`/packages/react/${type}/`)) {
                return (
                  `fs-react-${type}-` +
                  id.split(`/packages/react/${type}/`).pop().split('/').shift()
                )
              }
            }
            console.log(`Unmatched react chunk: ${id}`)
          }

          // Split site components/hooks into their own chunks
          for (const type of Object.keys(site)) {
            for (const entry of site[type]) {
              if (id.includes(`components/${entry}`)) return `fs-site-${type}-${entry}`
            }
          }
        },
        // We want CSS to be bundled under a deterministic filename so we can load it from EdA
        assetFileNames: (assetInfo) => {
          // Use style.css for the style bundle
          if (assetInfo.names.some((n) => n?.endsWith('.css'))) return 'style.css'
          // Use Vite's default for everything else
          return 'assets/[name]-[hash][extname]'
        },
      },
    },
  },
}

// Add import aliases for local components/hooks/context:
for (const [type, list] of Object.entries(site)) {
  for (const alias of list)
    config.resolve.alias[`${type}/${alias}`] = resolve(`./${type}/${alias}/index.jsx`)
}

// Default export is the Vite config
export default defineConfig(({ isSsrBuild }) => {
  // Default config is for the client build
  if (!isSsrBuild) return config

  // Server build (aka SSR build) needs some tweaks
  return {
    ...config,
    ssr: {
      // Node cannot load JSX
      noExternal: [/^@freesewing\//],
    },
    build: {
      outdir: 'build-ssr',
      rollupOptions: {},
    },
  }
})

/**
 * Convert :::type [title]\n content \n::: to <Popout> JSX
 */
export function convertPopouts(code) {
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
      result.push(`<Popout type="${type}"${titleAttr}>`, '')
      continue
    }

    if (stack.length > 0 && line.trim() === ':::') {
      stack.pop()
      result.push('', '</Popout>')
      continue
    }

    result.push(line)
  }

  // Close any unclosed admonitions
  while (stack.length > 0) {
    stack.pop()
    result.push('', '</Popout>')
  }

  return result.join('\n')
}
