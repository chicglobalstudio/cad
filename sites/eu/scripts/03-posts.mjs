import fs from 'fs'
import { glob } from 'glob'
import matter from 'gray-matter'
import { capitalize, orderBy } from '../../../packages/utils/src/index.mjs'
import { header } from './01-designs.mjs'

/*
 * We need an authenticated session to pull author info from the backend
 */
const API_KEY = process.env.BACKEND_API_KEY_ID
const API_SECRET = process.env.BACKEND_API_KEY_SECRET
const CREDENTIALS = Buffer.from(`${API_KEY}:${API_SECRET}`).toString('base64')

const parsePostsOnDisk = async () => {
  const lists = {
    blog: await glob('./blog/*/index.mdx'),
    newsletter: await glob('./newsletter/2*/index.mdx'),
    showcase: await glob('./showcase/*/index.mdx'),
  }
  const routing = {
    blog: { pages: {}, routes: {}, frontmatter: {} },
    showcase: { pages: {}, routes: {}, frontmatter: {} },
    newsletter: { pages: {}, routes: {}, frontmatter: {} },
  }
  const tags = []
  const authors = []
  const examples = {}
  const recentBlogPosts = []
  for (const type of Object.keys(lists)) {
    let i = 0
    for (const file of lists[type]) {
      // Extract content
      const content = await fs.readFileSync(file, 'utf-8')
      // Extract fontmatter
      const data = matter(content)
      // Store routing data
      i++
      const path = '/' + file.slice(0, -10)
      const Component = `${capitalize(type)}Post${i}`
      // We add the date so we can sort by date
      routing[type].frontmatter[path] = data.data
      routing[type].pages[Component] = file
      routing[type].routes[path] = `<Route path="${path}" element={(
          <PageWrapper title={\`${data.data.title}\`}>
            <${capitalize(type)}Post path="${path}"><${Component} /></${capitalize(type)}Post>
          </PageWrapper>
        )} />`
      // Handle tags
      if (data.data.tags) {
        if (Array.isArray(data.data.tags)) tags.push(...data.data.tags)
        else tags.push(data.data.tags)
      } else if (type === 'showcase') {
        console.log('Missing design tag in showcase post:', { file, data: data.data })
      }
      // Handle authors
      if (data.data.authors) {
        if (Array.isArray(data.data.authors)) authors.push(...data.data.authors)
        else authors.push(data.data.authors)
      } else {
        console.warn(`Missing authors in ${type} post:`, file)
      }
      // Showcase-specific logic
      if (type === 'showcase') {
        for (const tag of data.data.tags) {
          if (typeof examples[tag] === 'undefined') examples[tag] = []
          examples[tag].push({ title: data.data.title, id: file.split('/')[1] })
        }
      }
      // Blog-specific logic
      else if (type === 'blog') {
        recentBlogPosts.push({
          title: data.data.title,
          slug: file.split('/')[1],
          date: new Date(data.data.date).getTime(),
        })
      }
    }
  }

  return {
    authors: [...new Set(authors.sort())], // Make them unique
    tags: [...new Set(tags.sort())], // Make them unique
    examples,
    recentBlogPosts: orderBy(recentBlogPosts, 'date', 'desc').slice(0, 2),
    routing,
  }
}

const titles = {
  admin: 'FreeSewing Maintainer',
  user: 'FreeSewing User',
}

const userAsAuthor = (user) => {
  /*
   * FIXME: This backend endpoint is gone, so we need to provide a new solution
   * For now, we just hard-code the response
   */
  return {
    name: 'Unknown Author (under construction)',
    title: 'Author',
    url: '#',
    image_url: '#',
    bio: 'FIXME: This is a temporary placeholder, we are working on this',
  }

  // Original code below
  return {
    name: user.profile.username,
    title: titles[user.profile.role],
    url: `https://freesewing.eu/users/?id=${user.profile.id}`,
    image_url: `https://imagedelivery.net/ouSuR9yY1bHt-fuAokSA5Q/uid-${user.profile.ihash}/public`,
    bio: user.profile.bio,
  }
}

const loadUser = async (id) => {
  /*
   * FIXME: This backend endpoint is gone, so we need to provide a new solution
   * For now, we just hard-code the response
   */
  return { profile: { id } }

  // Original code below
  let result
  try {
    result = await fetch(`https://backend.freesewing.eu/users/${id}`, {
      headers: {
        Authorization: `Basic ${CREDENTIALS}`,
      },
    })
    if (result) result = await result.json()
  } catch (err) {
    console.warn(`Failed to load user with id ${id}`, err)
  }

  return result
}

/*
 * Write post type sitetree and frontmatter
 */
function writePostsFrontmatter(type, frontmatter) {
  const tree = {}
  const timeline = {}
  for (const [path, data] of Object.entries(frontmatter)) {
    tree[path] = data.title
    timeline[data.date + data.title] = { path, ...data }
  }
  const content = [
    header,
    `export const ${type}Tree = ${JSON.stringify(tree)}`,
    '',
    `export const ${type}Timeline = ${JSON.stringify(timeline)}`,
    '',
  ]
  fs.promises.writeFile(`./prebuild/sitetree-${type}.mjs`, content.join('\n'))
  fs.promises.writeFile(`./prebuild/frontmatter-${type}.json`, JSON.stringify(frontmatter))
}

/*
 * Write post routing data
 */
function writePostsRouting(type, routing) {
  fs.writeFileSync(
    `./prebuild/${type}-routes.json`,
    JSON.stringify(
      {
        pages: routing.pages,
        routes: routing.routes,
      },
      null,
      2
    )
  )
}

async function prebuild() {
  const all = {}
  const { authors, examples, tags, recentBlogPosts, routing } = await parsePostsOnDisk()
  // Grab author info
  for (const author of authors) {
    try {
      const user = await loadUser(author)
      if (user.profile.id) all[user.profile.id] = userAsAuthor(user)
    } catch (err) {
      console.warn(`Failed to load user with id ${author}`, err)
    }
    //await sleep()
  }
  // Write to disk
  fs.writeFileSync(`./prebuild/authors.json`, JSON.stringify(all, null, 2))
  fs.writeFileSync(
    `./prebuild/showcase-tags.mjs`,
    `export const tags = ${JSON.stringify([...new Set(tags.sort())])}`
  )
  fs.writeFileSync(
    `./prebuild/design-examples.mjs`,
    `export const examples = ${JSON.stringify(examples)}`
  )
  fs.writeFileSync(
    `./prebuild/recent-blog-posts.mjs`,
    `export const recentBlogPosts = ${JSON.stringify(recentBlogPosts, 0, 2)}`
  )
  for (const type of ['blog', 'showcase', 'newsletter']) {
    writePostsRouting(type, routing[type])
    writePostsFrontmatter(type, routing[type].frontmatter)
  }
}

/*
 * Backend is rate-limited. If we go too fast, things will fail
 */
function sleep(ms = 200) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

prebuild()
