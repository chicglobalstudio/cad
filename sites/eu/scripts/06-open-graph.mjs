import fs from 'fs'
import { designs } from '@freesewing/i18n'
import { capitalize } from '@freesewing/utils'
import { blogTree } from '../prebuild/sitetree-blog.mjs'
import { designTree } from '../prebuild/sitetree-designs.mjs'
import { mdxTree } from '../prebuild/sitetree-mdx.mjs'
import { newsletterTree } from '../prebuild/sitetree-newsletter.mjs'
import { showcaseTree } from '../prebuild/sitetree-showcase.mjs'
import { generateOgImages } from './og.mjs'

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
  }
}

await generateOpenGraphImages()
