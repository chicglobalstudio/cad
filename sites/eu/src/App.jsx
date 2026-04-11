import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { MDXProvider } from '@mdx-js/react'
import AppShell from './components/app-shell.jsx'
import DocLayout from './components/doc-layout.jsx'
import BlogLayout from './components/blog-layout.jsx'
import { mdxComponents } from './components/mdx/index.jsx'
import HomePage from './pages/home.jsx'
import BlogListPage from './pages/blog-list.jsx'
import ShowcaseListPage from './pages/showcase-list.jsx'
import NewsletterListPage from './pages/newsletter-list.jsx'
import NotFoundPage from './pages/not-found.jsx'
import EditorPage from './pages/editor.jsx'
import SignInPage from './pages/signin.jsx'
import SignUpPage from './pages/signup.jsx'
import OidcFlowPage from './pages/oidc-flow.jsx'
import EmailChangePage from './pages/confirm/emailchange.jsx'
import SignInConfirmPage from './pages/confirm/signin.jsx'
import SignUpConfirmPage from './pages/confirm/signup.jsx'
import WelcomeStartPage from './pages/welcome/index.jsx'
import WelcomeBioPage from './pages/welcome/bio.jsx'
import WelcomeComparePage from './pages/welcome/compare.jsx'
import WelcomeImgPage from './pages/welcome/img.jsx'
import WelcomeNewsletterPage from './pages/welcome/newsletter.jsx'
import WelcomeUnitsPage from './pages/welcome/units.jsx'
import WelcomeUsernamePage from './pages/welcome/username.jsx'

// Glob all MDX/MD content — paths are project-root-relative
const docModules = import.meta.glob('/docs/**/*.{mdx,md}', { eager: false })
const blogModules = import.meta.glob('/blog/**/index.{mdx,md}', { eager: false })
const showcaseModules = import.meta.glob('/showcase/**/index.{mdx,md}', { eager: false })
const newsletterModules = import.meta.glob('/newsletter/**/index.{mdx,md}', { eager: false })

// Convert a /docs/... file path to a URL route
function docPathToRoute(filePath) {
  return (
    filePath
      .replace(/^\/docs/, '')
      .replace(/\/index\.(mdx|md)$/, '')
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
      const Component = () => (
        <LayoutComponent frontmatter={frontmatter}>
          <MDXProvider components={mdxComponents}>
            <Content />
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

// Export doc paths for sidebar generation
export const allDocPaths = Object.keys(docModules)
