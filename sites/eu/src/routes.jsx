/**
 * Route configuration for the FreeSewing.eu
 *
 * We do not use a frontend framework, but instead rely on
 * React Router for routing. This means we configure routing explicitly.
 *
 * All routes are lazy-loaded for code splitting.
 */
import { Routes, Route } from 'react-router'
import { lazy, Suspense } from 'react'
import { PageWrapper } from 'components/Layout'

/*
 * Loading fallback (shows daisyUI spinner)
 *
 * Might want to make this a bit more FreeSewing theme at some point
 */
const PageLoading = () => (
  <div className="tw:flex tw:items-center tw:justify-center tw:min-h-screen">
    <span className="tw:loading tw:loading-spinner tw:loading-lg tw:text-primary" />
  </div>
)

/**
 * Helper to lazy-load page components
 */
const page = (loader) => lazy(loader)

/*
 * Pages
 */

// Home & misc pages
const HomePage = page(() => import('pages/index.jsx'))
const ThemePage = page(() => import('pages/theme.jsx'))

// Designs
const DesignsPage = page(() => import('mdx/designs/index.mdx'))

/*
 * Routing
 */

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/theme" element={<ThemePage />} />

        <Route
          path="/designs"
          element={
            <PageWrapper title="Designs">
              <DesignsPage />
            </PageWrapper>
          }
        />
      </Routes>
    </Suspense>
  )
}

/*

// Home page & misc
//
//import React from 'react'
//import { createBrowserRouter, RouterProvider } from 'react-router'
//import { MDXProvider } from '@mdx-js/react'
//import AppShell from './components/app-shell.jsx'
//import DocLayout from './components/doc-layout.jsx'
//import BlogLayout from './components/blog-layout.jsx'
//import { mdxComponents } from './components/Mdx/index.jsx'
//import BlogListPage from './pages/blog-list.jsx'
//import ShowcaseListPage from './pages/showcase-list.jsx'
//import NewsletterListPage from './pages/newsletter-list.jsx'
//import NotFoundPage from './pages/not-found.jsx'
//import EditorPage from './pages/editor.jsx'
//import SignInPage from './pages/signin.jsx'
//import SignUpPage from './pages/signup.jsx'
//import OidcFlowPage from './pages/oidc-flow.jsx'
//import EmailChangePage from './pages/confirm/emailchange.jsx'
//import SignInConfirmPage from './pages/confirm/signin.jsx'
//import SignUpConfirmPage from './pages/confirm/signup.jsx'
//import WelcomeStartPage from './pages/welcome/index.jsx'
//import WelcomeBioPage from './pages/welcome/bio.jsx'
//import WelcomeComparePage from './pages/welcome/compare.jsx'
//import WelcomeImgPage from './pages/welcome/img.jsx'
//import WelcomeNewsletterPage from './pages/welcome/newsletter.jsx'
//import WelcomeUnitsPage from './pages/welcome/units.jsx'
//import WelcomeUsernamePage from './pages/welcome/username.jsx'
//import { docModules, blogModules, showcaseModules, newsletterModules, setTitle } from './mdx.mjs'

// Convert a /mdx/... file path to a URL route
function docPathToRoute(filePath) {
  return (
    filePath
      .replace(/^\/mdx/, '')
      .replace(/\/(index|readme)\.(mdx|md)$/, '')
      .replace(/\.(mdx|md)$/, '') || '/'
  )
}

// Convert a content file path (blog, showcase, newsletter) to a URL route
function contentPathToRoute(filePath) {
  return filePath.replace(/\/index\.(mdx|md)$/, '').replace(/\.(mdx|md)$/, '')
}

// Create a React Router lazy route for an MDX module
function makeMdxRoute(routePath, loader, LayoutComponent) {
  return {
    path: routePath,
    lazy: async () => {
      const mod = await loader()
      const Content = mod.default
      const frontmatter = mod.frontmatter || {}
      setTitle(routePath, frontmatter.title)
      const Component = () => (
        <LayoutComponent frontmatter={frontmatter}>
          <MDXProvider components={mdxComponents}>
            <Content components={mdxComponents} />
          </MDXProvider>
        </LayoutComponent>
      )
      return { Component }
    },
  }
}

// Build routes from glob results
const docRoutes = Object.entries(docModules)
  .map(([filePath, loader]) => {
    const route = docPathToRoute(filePath)
    // Skip root — handled by static HomePage
    if (route === '/') return null
    return makeMdxRoute(route, loader, DocLayout)
  })
  .filter(Boolean)

const blogRoutes = Object.entries(blogModules).map(([filePath, loader]) =>
  makeMdxRoute(contentPathToRoute(filePath), loader, BlogLayout)
)

const showcaseRoutes = Object.entries(showcaseModules).map(([filePath, loader]) =>
  makeMdxRoute(contentPathToRoute(filePath), loader, BlogLayout)
)

const newsletterRoutes = Object.entries(newsletterModules).map(([filePath, loader]) =>
  makeMdxRoute(contentPathToRoute(filePath), loader, BlogLayout)
)

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      // Static pages
      { path: '/', Component: HomePage },
      { path: '/editor', Component: EditorPage },
      { path: '/signin', Component: SignInPage },
      { path: '/signup', Component: SignUpPage },
      { path: '/oidc-flow', Component: OidcFlowPage },
      // Confirmation pages
      { path: '/confirm/emailchange', Component: EmailChangePage },
      { path: '/confirm/signin', Component: SignInConfirmPage },
      { path: '/confirm/signup', Component: SignUpConfirmPage },
      // Welcome/onboarding pages
      { path: '/welcome', Component: WelcomeStartPage },
      { path: '/welcome/bio', Component: WelcomeBioPage },
      { path: '/welcome/compare', Component: WelcomeComparePage },
      { path: '/welcome/img', Component: WelcomeImgPage },
      { path: '/welcome/newsletter', Component: WelcomeNewsletterPage },
      { path: '/welcome/units', Component: WelcomeUnitsPage },
      { path: '/welcome/username', Component: WelcomeUsernamePage },

      // Content listing pages
      { path: '/blog', Component: BlogListPage },
      { path: '/showcase', Component: ShowcaseListPage },
      { path: '/newsletter', Component: NewsletterListPage },

      // MDX content pages
      ...docRoutes,
      ...blogRoutes,
      ...showcaseRoutes,
      ...newsletterRoutes,

      // 404 fallback
      { path: '*', Component: NotFoundPage },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
*/
