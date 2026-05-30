import React, { useState, useEffect } from 'react'
import { Link } from 'react-router'

// Eagerly load all blog post frontmatter for the listing
const blogModules = import.meta.glob('/blog/**/index.{mdx,md}', { eager: true })

function getPostsFromModules(modules, basePrefix) {
  return Object.entries(modules)
    .map(([filePath, mod]) => {
      const slug = filePath.replace(new RegExp(`^\\/${basePrefix}\\/(.*?)\\/index\\.(mdx|md)$`), '$1')
      const fm = mod.frontmatter || {}
      return {
        slug,
        path: `/${basePrefix}/${slug}`,
        title: fm.title || slug,
        date: fm.date || null,
        intro: fm.intro || fm.description || null,
        caption: fm.caption || null,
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

const allPosts = getPostsFromModules(blogModules, 'blog')

const POSTS_PER_PAGE = 10

export default function BlogListPage() {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE)
  const posts = allPosts.slice(0, page * POSTS_PER_PAGE)

  return (
    <div className="tw:max-w-4xl tw:mx-auto tw:px-4 tw:py-12">
      <h1 className="tw:font-black tw:tracking-tighter tw:mb-8">FreeSewing Blog</h1>
      <p className="tw:text-lg tw:opacity-70 tw:mb-12">News and updates from the people behind FreeSewing</p>

      <div className="tw:space-y-8">
        {posts.map((post) => (
          <article key={post.slug} className="tw:border-b tw:border-base-300 tw:pb-8">
            <Link to={post.path} className="tw:no-underline tw:text-base-content">
              <h2 className="tw:text-2xl tw:font-bold tw:hover:text-primary tw:transition-colors">{post.title}</h2>
            </Link>
            {post.date && (
              <p className="tw:text-sm tw:opacity-60 tw:mt-1">
                {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            )}
            {post.intro && <p className="tw:mt-3 tw:opacity-80 tw:leading-relaxed">{post.intro}</p>}
            <Link to={post.path} className="tw:text-sm tw:text-primary tw:mt-3 tw:inline-block tw:hover:underline">
              Read more →
            </Link>
          </article>
        ))}
      </div>

      {page < totalPages && (
        <div className="tw:text-center tw:mt-12">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="tw:daisy-btn tw:daisy-btn-outline"
          >
            Load more posts
          </button>
        </div>
      )}
    </div>
  )
}
