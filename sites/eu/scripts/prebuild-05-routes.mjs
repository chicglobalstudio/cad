import fs from 'fs'
import blogRoutes from '../prebuild/blog-routes.json' with { type: 'json' }
import showcaseRoutes from '../prebuild/showcase-routes.json' with { type: 'json' }
import newsletterRoutes from '../prebuild/newsletter-routes.json' with { type: 'json' }
import mdxRoutes from '../prebuild/mdx-routes.json' with { type: 'json' }
import { tags as showcaseTags } from '../prebuild/showcase-tags.mjs'
import showcaseFrontmatter from '../prebuild/frontmatter-showcase.json' with { type: 'json' }
import blogFrontmatter from '../prebuild/frontmatter-blog.json' with { type: 'json' }

// Figure out how many pages of 20 posts we need
const pageCount = {
  showcase: Math.ceil(Object.keys(showcaseFrontmatter).length / 20),
  blog: Math.ceil(Object.keys(blogFrontmatter).length / 20),
}

/*
 * All non-mdx pages are either:
 * - Not using the default layout
 * - A dynamic page that uses URL parameters
 */
const pages = [
  `// Home & misc pages`,
  `const HomePage = page(() => import('pages/index.jsx'), { jsx: true })`,
  `const EditorPage = page(() => import('pages/editor.jsx'), { jsx: true })`,
  `const HangoutPage = page(() => import('pages/hangout.jsx'), { jsx: true })`,
  `const ThemePage = page(() => import('pages/theme.jsx'))`,
  `const TagsPage = page(() => import('pages/tags.jsx'), { jsx: true })`,
  `const TagPage = page(() => import('pages/_tag.jsx'), { jsx: true })`,

  `// Login, Signin, and oauth flow pages`,
  `const SigninPage = page(() => import('pages/signin.jsx'), { jsx: true })`,
  `const SignupPage = page(() => import('pages/signup.jsx'), { jsx: true })`,

  `// Confirmation pages`,
  `const SigninConfirmationPage = page(() => import('pages/confirm/signin.jsx'), { jsx: true })`,
  `const SignupConfirmationPage = page(() => import('pages/confirm/signup.jsx'), { jsx: true })`,
  `const EmailChangeConfirmationPage = page(() => import('pages/confirm/emailchange.jsx'), { jsx: true })`,

  `// Welcome pages`,
  `const WelcomePage = page(() => import('pages/welcome/index.jsx'))`,
  `const WelcomeNewsletterPage = page(() => import('pages/welcome/newsletter.jsx'))`,
  `const WelcomeUnitsPage = page(() => import('pages/welcome/units.jsx'))`,
  `const WelcomeComparePage = page(() => import('pages/welcome/compare.jsx'))`,
  `const WelcomeUsernamePage = page(() => import('pages/welcome/username.jsx'))`,
  `const WelcomeBioPage = page(() => import('pages/welcome/bio.jsx'))`,

  `// Index pages for posts of various types`,
  `const BlogPage = page(() => import('pages/blog.jsx'), { jsx: true })`,
  `const ShowcasePage = page(() => import('pages/showcase.jsx'), { jsx: true })`,
  `const ShowcaseTagPage = page(() => import('pages/showcasetag.jsx'), { jsx: true })`,

  `// Dynamic URL pages`,
  `const AccountMsetPage = page(() => import('pages/account/data/sets/__uuid.jsx'))`,
  `const AccountPatternPage = page(() => import('pages/account/data/patterns/__uuid.jsx'))`,
  `const CuratedSetPage = page(() => import('pages/curated-sets/__uuid.jsx'))`,
  `const PublicPatternPage = page(() => import('pages/patterns/__uuid.jsx'))`,
  `const UserProfilePage = page(() => import('pages/users/__uuid.jsx'))`,
]
const routes = [
  `{/* Home & misc */}`,
  `<Route path="/" element={<HomePage />} />`,
  `<Route path="/editor/:design?/:view?" element={<EditorPage />} />`,
  `<Route path="/hangout" element={<HangoutPage />} />`,
  `<Route path="/theme" element={<ThemePage />} />`,
  `<Route path="/tags" element={<TagsPage />} />`,
  `<Route path="/tags/:tag" element={<TagPage />} />`,

  `{/* Login, Signin, and oauth flow pages */}`,
  `<Route path="/signin" element={<SigninPage />} />`,
  `<Route path="/signup" element={<SignupPage />} />`,

  `{/* Dyamic URL pages | Legacy dirty URL versions*/}`,
  `<Route path="/account/data/sets/set" element={<AccountMsetPage />} />`,
  `<Route path="/account/data/patterns/pattern" element={<AccountPatternPage />} />`,
  `<Route path="/confirm/signin" element={<SigninConfirmationPage />} />`,
  `<Route path="/confirm/signup" element={<SignupConfirmationPage />} />`,
  `<Route path="/confirm/emailchange" element={<EmailChangeConfirmationPage />} />`,
  `<Route path="/confirm/emailchange/:uuid" element={<EmailChangeConfirmationPage />} />`,
  `<Route path="/pattern" element={<PublicPatternPage />} />`,
  `<Route path="/users" element={<UserProfilePage />} />`,

  `{/* Dyamic URL pages | New clean URL versions*/}`,
  `<Route path="/account/data/sets/:uuid" element={<AccountMsetPage />} />`,
  `<Route path="/account/data/patterns/:uuid" element={<AccountPatternPage />} />`,
  `<Route path="/confirm/signin/:uuid" element={<SigninConfirmationPage />} />`,
  `<Route path="/curated-sets/:uuid" element={<CuratedSetPage />} />`,
  `<Route path="/patterns/:uuid" element={<PublicPatternPage />} />`,
  `<Route path="/users/:uuid" element={<UserProfilePage />} />`,

  `{/* Welcome pages */}`,
  `<Route path="/welcome" element={<WelcomePage />} />`,
  `<Route path="/welcome/units" element={<WelcomeUnitsPage />} />`,
  `<Route path="/welcome/compare" element={<WelcomeComparePage />} />`,
  `<Route path="/welcome/username" element={<WelcomeUsernamePage />} />`,
  `<Route path="/welcome/bio" element={<WelcomeBioPage />} />`,

  `{/* Index pages for posts of various types */}`,
  `<Route path="/blog" element={<BlogPage />} />`,
  `<Route path="/showcase" element={<ShowcasePage page={1}/>} />`,
  `{/* Paging for showcase posts */}`,
]
// Showcase pages according to pageCount
for (let i = 1; i <= pageCount.showcase; i++)
  routes.push(`<Route path="/showcase/page/${i}" element={<ShowcasePage page={${i}}/>} />`)
routes.push(`{/* Tags pages for showcase posts */}`)
for (const tag of showcaseTags)
  routes.push(`<Route path="/showcase/tags/${tag}" element={<ShowcaseTagPage tag="${tag}"/>} />`)
// Blog pages according to pageCount
for (let i = 1; i <= pageCount.blog; i++)
  routes.push(`<Route path="/blog/page/${i}" element={<BlogPage page={${i}}/>} />`)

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
import { BlogPost } from 'components/Blog'
import { ShowcasePost } from 'components/Showcase'
import { NewsletterPost } from 'components/Newsletter'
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
    default: (props) => {
      if (opts.jsx || opts.post) return <Content toc={toc} frontmatter={frontmatter} {...props}/>
      return (
        <PageWrapper toc={toc} frontmatter={frontmatter} {...props}>
          <MdxWrapper toc={toc} frontmatter={frontmatter} {...props}>
            <Content toc={toc} frontmatter={frontmatter} {...props}/>
          </MdxWrapper>
        </PageWrapper>
      )
    }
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

  // Cycle through post pages to generate import code
  for (const [Name, path] of Object.entries({
    ...blogRoutes.pages,
    ...showcaseRoutes.pages,
    ...newsletterRoutes.pages,
  })) {
    all.pages.push(`const ${Name} = page(() => import("${path}"), { post: true })`)
  }

  // Cycle through regular mdx pages to generate import code
  for (const [Name, path] of Object.entries(mdxRoutes.pages)) {
    all.pages.push(`const ${Name} = page(() => import("${path}"))`)
  }

  // Cycle through elements to generate the routing entries
  for (const route of Object.values({
    ...blogRoutes.routes,
    ...showcaseRoutes.routes,
    ...newsletterRoutes.routes,
    ...mdxRoutes.routes,
  }))
    all.routes.push(route)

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
