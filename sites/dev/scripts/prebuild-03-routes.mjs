import fs from 'fs'
import mdxRoutes from '../prebuild/mdx-routes.json' with { type: 'json' }

// Non-dynamic pages/routes
const pages = [
  `// Home & misc pages`,
  `const HomePage = page(() => import('pages/index.jsx'), { jsx: true })`,
  `const SitemapPage = page(() => import('pages/sitemap.jsx'), { jsx: true })`,
  `const TagsPage = page(() => import('pages/tags.jsx'), { jsx: true })`,
  `const TagPage = page(() => import('pages/_tag.jsx'), { jsx: true })`,
]
const routes = [
  `{/* Home page */}`,
  `<Route path="/" element={<HomePage />} />`,
  `<Route path="/sitemap" element={<SitemapPage />} />`,
  `<Route path="/tags" element={<TagsPage />} />`,
  `<Route path="/tags/:tag" element={<TagPage />} />`,
]

const routesTemplate = `/*
 * Route configuration for the FreeSewing.eu
 *
 * We do not use a frontend framework, but instead rely on
 * React Router for routing. This means we configure routing explicitly.
 *
 * All routes are lazy-loaded for code splitting.
 *
 * The routes are auto-generated. We do this so that our bundler can do
 * a static analysis of all the import paths, which we cannot do if we
 * generate them dynamically.
 *
 * See scripts/05-routes.mjs for details.
 */
import { Routes, Route } from 'react-router'
import { lazy, Suspense } from 'react'
import { PageWrapper } from 'components/Layout'
import { MdxWrapper } from 'components/Mdx'
import { DesignIcon } from '@freesewing/react/components/Icon'

/*
 * Loading fallback (shows daisyUI spinner)
 *
 * Might want to make this a bit more FreeSewing-themed at some point
 */
const PageLoading = () => (
  <div className="tw:flex tw:items-center tw:justify-center tw:min-h-screen">
    <span className="tw:loading tw:loading-spinner tw:loading-lg tw:text-primary" />
  </div>
)

/*
 * Helper to lazy-load page components
 */
const page = (loader, opts={}) => lazy(async () => {
  const { default: Content, toc = [], frontmatter = {} } = await loader()

  return {
    default: (props) => opts.jsx
      ? <Content toc={toc} frontmatter={frontmatter} {...props}/>
      : (
        <PageWrapper toc={toc} frontmatter={frontmatter} {...props}>
          <MdxWrapper toc={toc} frontmatter={frontmatter} {...props}>
            <Content toc={toc} frontmatter={frontmatter} {...props}/>
          </MdxWrapper>
        </PageWrapper>
      )
  }
})

// Auto-generated Imports
`

const routesStart = `

// Auto-generated Routes
export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
`
const routesEnd = `
      </Routes>
    </Suspense>
  )
}
`

function generateRoutes() {
  const all = {
    pages: [...pages],
    routes: [...routes],
  }

  // Cycle through pages to generate import code
  for (const [Name, path] of Object.entries(mdxRoutes.pages)) {
    all.pages.push(`const ${Name} = page(() => import("${path}"))`)
  }

  // Cycle through elements to generate routing entries
  for (const route of Object.values(mdxRoutes.routes)) all.routes.push(route)

  // Write routing file to disk
  fs.writeFileSync(
    `./src/routes.jsx`,
    routesTemplate +
      all.pages.join('\n') +
      routesStart +
      all.routes.map((r) => `        ${r}`).join('\n') +
      routesEnd
  )
}

generateRoutes()
