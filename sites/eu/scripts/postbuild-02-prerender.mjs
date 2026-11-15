/*
 * We pre-render most pages of FreeSewing.eu to static HTML
 * This improves SEO and also allows us to inject an open
 * graph image for every page which will work when fetched
 * from a social media site.
 *
 * This is not _strictly_ required. It's more that we want to.
 *
 * It will automatically be handled by the SSR build script.
 * (npm run ssrbuild)
 */
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises'
import path from 'node:path'
import { render } from '../dist/entry-server.js'
import { pagesToPrerender } from '../prebuild/prerender.mjs'
import { ogImageList } from '../prebuild/og-images.mjs'

const OUT = 'build'
const SITE = 'https://freesewing.eu'

const template = await readFile(path.join(OUT, 'index.html'), 'utf8')

/*
 * Keep an untouched copy of the SPA shell for the server's fallback route.
 * Pre-rendered pages overwrite nothing, but if you ever pre-render '/', the
 * fallback must NOT be the home page's HTML, or every client-rendered route
 * would flash the home page and then fail to hydrate.
 */
await copyFile(path.join(OUT, 'index.html'), path.join(OUT, 'spa.html'))

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  )

const headTags = ({ path: url, title }) => {
  const t = esc(title)
  const og = `${SITE}/og${url === '/' ? '/index' : url}.png`
  return `
    <title>${t} - FreeSewing</title>
    <link rel="canonical" href="${SITE}${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${t}" />
    <meta property="og:url" content="${SITE}${url}" />
    <meta property="og:image" content="${og}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
  `
}

const rootRe = /<div id="root" class="min-h-screen">\s*<\/div>/
if (!rootRe.test(template)) throw new Error('Could not find <div id="root"></div> in index.html')

const failed = []
let done = 0
for (const page of pagesToPrerender) {
  try {
    const html = await render(page.path)
    const out = template
      .replace(/<title>[\s\S]*?<\/title>/, '') // drop the generic title
      .replace('</head>', `${headTags(page)}</head>`)
      .replace(rootRe, `<div id="root">${html}</div>`)
    const file = path.join(OUT, page.path, 'index.html')
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, out)
    done++
  } catch (err) {
    console.log({ err })
    failed.push(page.path)
    console.error(`prerender: ${page.path} failed: ${err.message}`)
  }
}

console.log(`prerender: ${done} page(s) written, ${failed.length} failed`)
if (failed.length) process.exit(1)
