/*
 * This is the logic to generate Open Graph (og) images.
 *
 * We used to handle this with an SVG template in which we did string replacement
 * and then convert that to PNG using sharp, but that's a dependency that needs
 * native compiling, so it is not only heavy/slow but also make it harder for
 * (aspiring) contributors to work on the site.
 *
 * So nowadays we use Satori + resvg-wasm, so native JS + WebAssembly.
 *
 * The images we generate are 1200x630 PNGs, which is a good fit for OG.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { createElement } from 'react'
import satori from 'satori'
import { initWasm, Resvg } from '@resvg/resvg-wasm'

/*
 * Abstract size in case we want to change this at some point
 */
const config = {
  width: 1200,
  height: 630,
}

/*
 * Satori wants a .ttf or .woff file but keeping such a file in the repository
 * seems like a bad idea. We could .gitignore it, but that would be a footgun
 * for people getting started with the repo.
 * So, instead we load it from @fontsource since they publish .woff files.
 */
const fontFile = (weight = 400) =>
  new URL(import.meta.resolve(`@fontsource/outfit/files/outfit-latin-${weight}-normal.woff2`))

/*
 * WebAssembly should only be initiated once with initWasm()
 * so we keep this in the global scope
 */
let ready = null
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
export async function renderOgImage({ title, section = '' }) {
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
export async function generateOgImages(pages, outputFolder = 'build/og') {
  for (const page of pages) {
    const file = path.join(outputFolder, `${page.slug || 'index'}.png`)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, await renderOgImage(page))
  }
}
