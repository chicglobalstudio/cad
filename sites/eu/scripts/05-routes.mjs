import fs from 'fs'
import designRoutes from '../prebuild/design-routes.json' with { type: 'json' }

// Non-dynamic pages/routes
const pages = [
  `// Home & misc pages`,
  `const HomePage = page(() => import('pages/index.jsx'))`,
  `const ThemePage = page(() => import('pages/theme.jsx'))`,
  '',
  `// Designs`,
  `const DesignsPage = page(() => import('mdx/designs/index.mdx'))`,
]
const routes = [
  `{/* Home & misc */}`,
  `<Route path="/" element={<HomePage />} />`,
  `<Route path="/theme" element={<ThemePage />} />`,
  `{/* designs */}`,
  `<Route path="/designs" element={<PageWrapper title="Designs" Icon={DesignIcon} wide><DesignsPage /></PageWrapper>} />`,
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
const page = (loader) => lazy(loader)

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
  for (const [Name, path] of Object.entries(designRoutes.pages)) {
    all.pages.push(`const ${Name} = page(() => import("${path}.mdx"))`)
  }

  // Cycle through elements to generate routing entries
  for (const route of Object.values(designRoutes.routes)) all.routes.push(route)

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
