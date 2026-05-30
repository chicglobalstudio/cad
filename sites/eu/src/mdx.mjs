// Glob all MDX/MD content — paths are project-root-relative
export const docModules = import.meta.glob('/mdx/**/*.{mdx,md}', { eager: false })
export const blogModules = import.meta.glob('/blog/**/index.{mdx,md}', { eager: false })
export const showcaseModules = import.meta.glob('/showcase/**/index.{mdx,md}', { eager: false })
export const newsletterModules = import.meta.glob('/newsletter/**/index.{mdx,md}', { eager: false })

// Export doc paths for sidebar generation
export const allDocPaths = Object.keys(docModules)

// List of paths we do not want to expose in the sidebar
export const hiddenPaths = [
  '/add',
  '/add/showcase',
  '/admin',
  '/admin/subscribers',
  '/curated-sets',
  '/curated-sets/set',
  '/donate',
  '/id',
  '/includes',
  '/includes/aboutbriansleevecap',
  '/includes/controltip',
  '/patrons',
  '/patrons/join',
  '/pattern',
  '/profile',
  '/set',
  '/stats',
  '/support',
  '/users',
]

export const titles = {}

export const setTitle = (path, title) => (titles[path] = title)
export const getTitle = (path) => {
  console.log(titles)
  return titles[path]
}
