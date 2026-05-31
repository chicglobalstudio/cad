import React, { useState } from 'react'
import { Link } from 'react-router'

const showcaseModules = import.meta.glob('/showcase/**/index.{mdx,md}', { eager: true })

function getShowcases(modules) {
  return Object.entries(modules)
    .map(([filePath, mod]) => {
      const slug = filePath.replace(/^\/showcase\/(.*?)\/index\.(mdx|md)$/, '$1')
      const fm = mod.frontmatter || {}
      return {
        slug,
        path: `/showcase/${slug}`,
        title: fm.title || slug,
        date: fm.date || null,
        maker: fm.maker || null,
        designs: fm.designs || [],
        img: fm.img || null,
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

const allShowcases = getShowcases(showcaseModules)

const ITEMS_PER_PAGE = 50

export default function ShowcaseListPage() {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(allShowcases.length / ITEMS_PER_PAGE)
  const items = allShowcases.slice(0, page * ITEMS_PER_PAGE)

  return (
    <div className="tw:max-w-7xl tw:mx-auto tw:px-4 tw:py-12">
      <h1 className="tw:font-black tw:tracking-tighter tw:mb-4">FreeSewing Showcase</h1>
      <p className="tw:text-lg tw:opacity-70 tw:mb-12">
        Get inspiration from the FreeSewing community
      </p>

      <div className="tw:grid tw:grid-cols-1 tw:sm:grid-cols-2 tw:lg:grid-cols-3 tw:gap-6">
        {items.map((item) => (
          <Link
            key={item.slug}
            to={item.path}
            className="tw:block tw:rounded-lg tw:bg-base-200 tw:overflow-hidden tw:no-underline tw:text-base-content tw:hover:shadow-lg tw:transition-shadow"
          >
            <div className="tw:p-4">
              <h2 className="tw:text-lg tw:font-semibold tw:mb-1 tw:m-0">{item.title}</h2>
              {item.maker && <p className="tw:text-sm tw:opacity-60">by {item.maker}</p>}
              {item.designs?.length > 0 && (
                <div className="tw:flex tw:flex-wrap tw:gap-1 tw:mt-2">
                  {item.designs.map((d) => (
                    <span
                      key={d}
                      className="tw:text-xs tw:bg-primary/10 tw:text-primary tw:px-2 tw:py-0.5 tw:rounded-full"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {page < totalPages && (
        <div className="tw:text-center tw:mt-12">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="tw:daisy-btn tw:daisy-btn-outline"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  )
}
