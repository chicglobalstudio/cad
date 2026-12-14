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
    title: 'Welcome to FreeSewing.dev',
    hide_from_sidebar: true,
  },
  '/tags': {
    title: 'Tags',
    hide_from_sidebar: true,
  },
  '/_tag': {
    title: 'Tag',
    hide_from_sidebar: true,
  },
}

