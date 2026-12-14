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
  '/': {
    title: 'Welcome to FreeSewing.eu',
    hide_from_sidebar: true,
  },
  '/account/data/patterns/__uuid': {
    title: 'Pattern',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/account/data/sets/__uuid': {
    title: 'Set',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/blog': {
    title: 'Blog',
    icon: 'rss',
    order: '030',
  },
  '/confirm/emailchange': {
    title: 'Change email',
    hide_from_sidebar: true,
  },
  '/confirm/signin': {
    title: 'Sign in',
    hide_from_sidebar: true,
  },
  '/confirm/signup': {
    title: 'Sign up',
    hide_from_sidebar: true,
  },
  '/curated-sets/__uuid': {
    title: 'Curated set',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/editor': {
    title: 'Editor',
    icon: 'options',
    order: '040',
  },
  '/hangout': {
    title: 'Hangout',
    hide_from_sidebar: true,
  },
  '/oidc-flow': {
    title: 'OIDC Flow',
    hide_from_sidebar: true,
  },
  '/patterns/__uuid': {
    title: 'Pattern',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/showcase': {
    title: 'Showcase',
    icon: 'showcase',
    order: '020',
  },
  '/showcasetag': {
    title: 'Showcase Tag',
    hide_from_sidebar: true,
  },
  '/signin': {
    title: 'Sign In',
    hide_from_sidebar: true,
  },
  '/signup': {
    title: 'Join FreeSewing',
    hide_from_sidebar: true,
  },
  '/theme': {
    title: 'Theme demo page',
    hide_from_sidebar: true,
  },
  '/users/__uuid': {
    title: 'User',
    hide_from_sidebar: true,
    hide_from_sitemap: true,
  },
  '/welcome': {
    title: 'Welcome',
    hide_from_sidebar: true,
  },
  '/welcome/bio': {
    title: 'Bio',
    hide_from_sidebar: true,
  },
  '/welcome/compare': {
    title: 'Compare',
    hide_from_sidebar: true,
  },
  '/welcome/img': {
    title: 'Avatar',
    hide_from_sidebar: true,
  },
  '/welcome/newsletter': {
    title: 'Newsletter',
    hide_from_sidebar: true,
  },
  '/welcome/units': {
    title: 'Units',
    hide_from_sidebar: true,
  },
  '/welcome/username': {
    title: 'Username',
    hide_from_sidebar: true,
  },
}

