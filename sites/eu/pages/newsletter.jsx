import React from 'react'
import { Link } from 'react-router'

const newsletterModules = import.meta.glob('/newsletter/**/index.{mdx,md}', { eager: true })

function getNewsletters(modules) {
  return Object.entries(modules)
    .map(([filePath, mod]) => {
      const slug = filePath.replace(/^\/newsletter\/(.*?)\/index\.(mdx|md)$/, '$1')
      const fm = mod.frontmatter || {}
      return {
        slug,
        path: `/newsletter/${slug}`,
        title: fm.title || slug,
        date: fm.date || null,
        intro: fm.intro || fm.description || null,
      }
    })
    .filter((p) => p.title)
    .sort((a, b) => {
      if (!a.date && !b.date) return 0
      if (!a.date) return 1
      if (!b.date) return -1
      return new Date(b.date) - new Date(a.date)
    })
}

const allNewsletters = getNewsletters(newsletterModules)

export default function NewsletterListPage() {
  return (
    <div className="tw:max-w-4xl tw:mx-auto tw:px-4 tw:py-12">
      <h1 className="tw:font-black tw:tracking-tighter tw:mb-4">FreeSewing Newsletter</h1>
      <p className="tw:text-lg tw:opacity-70 tw:mb-12">
        Four times per year, honest wholesome content, no ads, no nonsense.
      </p>

      <div className="tw:space-y-6">
        {allNewsletters.map((item) => (
          <article key={item.slug} className="tw:border-b tw:border-base-300 tw:pb-6">
            <Link to={item.path} className="tw:no-underline tw:text-base-content">
              <h2 className="tw:text-xl tw:font-bold tw:hover:text-primary tw:transition-colors">
                {item.title}
              </h2>
            </Link>
            {item.date && (
              <p className="tw:text-sm tw:opacity-60 tw:mt-1">
                {new Date(item.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            )}
            {item.intro && <p className="tw:mt-2 tw:opacity-80">{item.intro}</p>}
          </article>
        ))}
      </div>
    </div>
  )
}
