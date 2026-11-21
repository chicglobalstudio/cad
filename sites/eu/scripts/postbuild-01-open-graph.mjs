/*
 * This is the logic to generate Open Graph (OG) images.
 *
 * We used to handle this with an SVG template in which we did string replacement
 * and then convert that to PNG using sharp, but that's a dependency that needs
 * native compiling, so it is not only heavy/slow but also make it harder for
 * (aspiring) contributors to work on the site.
 *
 * So nowadays we use Satori + resvg-wasm, so native JS + WebAssembly.
 *
 * The images we generate are 1200x630 PNGs, the size preferred by OG.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { createElement } from 'react'
import satori from 'satori'
import { initWasm, Resvg } from '@resvg/resvg-wasm'
import { designs } from '@freesewing/i18n'
import { capitalize } from '../../../scripts/utils.mjs'
import { blogTree } from '../prebuild/sitetree-blog.mjs'
import { designTree } from '../prebuild/sitetree-designs.mjs'
import { mdxTree } from '../prebuild/sitetree-mdx.mjs'
import { newsletterTree } from '../prebuild/sitetree-newsletter.mjs'
import { showcaseTree } from '../prebuild/sitetree-showcase.mjs'

/*
 * This first part of the file is the logic to figure out the list of
 * images we need to generate, and making sure we have the data to do so
 */

/*
 * These sections are in order of the amount of images
 */
const sections = {
  Newsletter: newsletterTree,
  Designs: designTree,
  Blog: blogTree,
  Showcase: showcaseTree,
  Documentation: mdxTree,
}

/*
 * This function sets the section since for MDX the section depends a bit
 */
function getSection(slug, defaultSection) {
  let section = defaultSection
  if (defaultSection === 'Documentation') {
    const [a, b, c] = slug.split('/').slice(1)
    if (a === 'account') section = 'FreeSewing Account'
    else if (a === 'admin') section = 'FreeSewing Administration'
    else if (a === 'add') section = 'Add to FreeSewing'
    else if (a === 'designs') section = 'FreeSewing Designs'
    else if (a === 'docs') {
      if (b === 'designs') {
        if (c && designs[c]) section = `${designs[c].t}: Documentation`
        section = 'Designs documentation'
      } else if (b === 'measurements') section = `How to take measurements`
      else if (b === 'sewing') section = `Sewing terminology`
      else if (b === 'editor') section = `Editor documentation`
      else section = 'Documentation'
    } else if (a === 'tools') section = 'Tooling'
    else if (a === 'support') section = 'Support'
    else if (a === 'stats') section = 'Stats'
    else if (a === 'set') section = 'Measurements sets'
    else if (a === 'profile') section = 'User profile'
    else if (a === 'id') section = 'User ID'
    else if (a === 'error') section = 'Oh no'
    else if (a === 'donate') section = 'Support us'
    else if (a === 'status') section = 'Status'
    else if (a === 'patrons') section = 'FreeSewing Patrons'
    else if (a === 'curated-sets') section = 'Curated measurements'
  }

  return section
}

async function generateOpenGraphImages() {
  const images = []
  for (const [section, pages] of Object.entries(sections)) {
    console.log(
      `Generating ${Object.keys(pages).length} open graph images for ${section} content...`
    )
    await generateOgImages(
      Object.keys(pages).map((slug) => ({
        slug,
        title: pages[slug],
        section: getSection(slug, section),
      }))
    )
    images.push(...Object.keys(pages))
  }

  /*
   * Write the list of generated images to disk so we can inject them when
   * we pre-render to static HTML
   */
  await writeFile(
    './prebuild/og-images.mjs',
    `export const ogImageList = ${JSON.stringify(images)}`
  )
}

/*
 * Logic to actually generate the images starts here
 */

/*
 * Abstract size in case we want to change this at some point
 */
function getOgConfig() {
  return {
    width: 1200,
    height: 630,
  }
}

/*
 * Satori wants a .ttf or .woff file but keeping such a file in the repository
 * seems like a bad idea. We could .gitignore it, but that would be a footgun
 * for people getting started with the repo.
 * So, instead we load it from @fontsource since they publish .woff files.
 */
function fontFile(weight = 400) {
  return new URL(
    import.meta.resolve(`@fontsource/outfit/files/outfit-latin-${weight}-normal.woff2`)
  )
}

/*
 * WebAssembly should only be initiated once with initWasm()
 * so we keep this in the global scope
 * (we need var here to avoid the Temporal Dead Zone)
 */
var ready = null
function init() {
  ready ??= (async () => {
    await initWasm(await readFile(new URL(import.meta.resolve('@resvg/resvg-wasm/index_bg.wasm'))))
    return {
      fonts: [
        // We use 200 and 700 for regular and bold
        { name: 'Outfit', data: await readFile(fontFile(200)), weight: 200, style: 'normal' },
        { name: 'Outfit', data: await readFile(fontFile(700)), weight: 700, style: 'normal' },
      ],
      // We load a background SVG here so we merely have to add text
      logo:
        'data:image/svg+xml;base64,' +
        (await readFile('../../artwork/img/ogbg.svg')).toString('base64'),
    }
  })()
  return ready
}

/*
 * This is the layout for the Open Graph image.
 *
 * Note that this _looks like_ React, but it is not.
 * There's no JSX support as we want to be able to run this in the build step, which is pure NodeJS.
 * We only use React's createElement here because it's the object structure Satori expects.
 * But it will never be rendered by React, it's just that React is a dependency anyway,
 * so we might as well re-use it rather than implement our own.
 *
 * When it comes to HTML/CSS, Satori does not support everything.
 * Check the details at: https://github.com/vercel/satori
 */
function OgImage({ title, section, logo }) {
  const config = getOgConfig()
  return createElement(
    'div',
    {
      style: {
        ...config,
        display: 'flex',
        flexDirection: 'column',
        padding: 0,
        backgroundImage: `url(${logo})`,
        color: '#ffffff',
        fontFamily: 'Outfit',
      },
    },
    createElement(
      'div',
      {
        style: {
          margin: '195px 50px 5px 50px',
          display: 'block',
          fontSize: 36,
          fontWeight: 700,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
        },
      },
      section
    ),
    createElement(
      'div',
      {
        style: {
          margin: '0px 50px 150px 50px',
          display: 'block',
          fontSize: title.length > 110 ? 54 : 72,
          fontWeight: 200,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          lineClamp: 4,
        },
      },
      title
    )
  )
}

/*
 * Renders a single image
 *
 * @param {string} title - The page title
 * @param {string} section - The page section
 */
async function renderOgImage({ title, section = '' }) {
  const config = getOgConfig()
  const { fonts, logo } = await init()
  const svg = await satori(OgImage({ title, section, logo }), { ...config, fonts })
  return new Resvg(svg, { fitTo: { mode: 'width', value: config.width } }).render().asPng()
}

/*
 * Renders an array of images
 *
 * @param {array} pages - The pages to generate images for
 * @param {string} outputFolder - The folder to save output under
 */
async function generateOgImages(pages, outputFolder = 'build/og') {
  for (const page of pages) {
    const file = path.join(outputFolder, `${page.slug || 'index'}.png`)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, await renderOgImage(page))
  }
}

/*
 * We have disabled the generation of Open Graph images for all pages
 * and currently just always send the static image at static/img/og.png
 *
 * Generating OG images for all pages takes a long time, so long that it
 * tends to timeout the build on our hosting provider.
 * Furthermore, there's perhaps not that much value in having an OG image
 * for every little documentation page.
 *
 * In the future, we may want to add some OG images for perhaps design
 * pages and so on. For this reason, I have not removed this logic,
 * but instead merely commented out the line below.
 *
await generateOpenGraphImages()
 */
