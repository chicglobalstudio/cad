/*
 * You can get a list of .jsx pages with: * npm run jsxlist
 *
 * For each page path, we need a frontmatter object.
 * For .mdx that is easy, but for .jsx it is not easy in the sense
 * that we need to be able to load this in the prebuild step (pure NodeJS).
 *
 * So, we maintain this file here, which is a bit easier.
 * The downside is that it is a bit inconvenient when adding a new .jsx page
 * However, those pages are typically for advanced stuff, and so they are
 * unlikely to be worked on by casual contributors.
 */
export const frontmatter = {
  '/theme': {
    title: 'Theme demo page',
    hide_from_sidebar: true,
  },
  '/signup': {
    title: 'Join FreeSewing',
    hide_from_sidebar: true,
  },
  '/signin': {
    title: 'Sign In',
    hide_from_sidebar: true,
  },
  '/showcasetag': {
    title: 'Showcase Tag',
    hide_from_sidebar: true,
  },
  '/showcase': {
    title: 'Showcase',
    sidebar_position: '020',
  },
  '/oidc-flow': {
    title: 'OIDC Flow',
    hide_from_sidebar: true,
  },
  '/': {
    title: 'Welcome to FreeSewing.eu',
    hide_from_sidebar: true,
  },
  '/hangout': {
    title: 'Hangout',
    hide_from_sidebar: true,
  },
  '/editor': {
    title: 'Editor',
    sidebar_position: '040',
  },
  '/blog': {
    title: 'Blog',
    sidebar_position: '030',
  },
  '/users/__uuid': {
    title: 'User',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/welcome/username': {
    title: 'Username',
    hide_from_sidebar: true,
  },
  '/welcome/units': {
    title: 'Units',
    hide_from_sidebar: true,
  },
  '/welcome/newsletter': {
    title: 'Newsletter',
    hide_from_sidebar: true,
  },
  '/welcome': {
    title: 'Welcome',
    hide_from_sidebar: true,
  },
  '/welcome/img': {
    title: 'Avatar',
    hide_from_sidebar: true,
  },
  '/welcome/compare': {
    title: 'Compare',
    hide_from_sidebar: true,
  },
  '/welcome/bio': {
    title: 'Bio',
    hide_from_sidebar: true,
  },
  '/patterns/__uuid': {
    title: 'Pattern',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/curated-sets/__uuid': {
    title: 'Curated set',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/confirm/signup': {
    title: 'Sign up',
    hide_from_sidebar: true,
  },
  '/confirm/signin': {
    title: 'Sign in',
    hide_from_sidebar: true,
  },
  '/confirm/emailchange': {
    title: 'Change email',
    hide_from_sidebar: true,
  },
  '/account/data/sets/__uuid': {
    title: 'Set',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/account/data/patterns/__uuid': {
    title: 'Pattern',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
}


