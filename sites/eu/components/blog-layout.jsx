import React from 'react'
import { Link } from 'react-router'
import { useLocation } from 'react-router'

function formatDate(dateStr) {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export default function BlogLayout({ children, frontmatter = {} }) {
  const location = useLocation()
  const { title, date, authors, caption, intro } = frontmatter

  // Determine section (blog, showcase, newsletter)
  const section = location.pathname.split('/')[1] || 'blog'
  const sectionLabels = {
    blog: { title: 'Blog', href: '/blog' },
    showcase: { title: 'Showcase', href: '/showcase' },
    newsletter: { title: 'Newsletter', href: '/newsletter' },
  }
  const sectionInfo = sectionLabels[section] || sectionLabels.blog

  return (
    <div className="tw:max-w-7xl tw:mx-auto tw:px-4 tw:py-8">
      <nav className="tw:text-sm tw:mb-6 tw:opacity-60">
        <Link
          to={sectionInfo.href}
          className="tw:hover:opacity-100 tw:no-underline hover:tw:underline"
        >
          ← Back to {sectionInfo.title}
        </Link>
      </nav>

      <article className="tw:max-w-prose tw:mx-auto">
        {title && <h1 className="tw:break-words tw:mb-2">{title}</h1>}

        {(date || authors) && (
          <div className="tw:flex tw:flex-row tw:gap-4 tw:items-center tw:text-sm tw:opacity-60 tw:mb-6">
            {date && <span>{formatDate(date)}</span>}
          </div>
        )}

        {intro && (
          <p className="tw:text-lg tw:font-medium tw:opacity-80 tw:mb-8 tw:leading-relaxed">
            {intro}
          </p>
        )}

        <div>{children}</div>
      </article>
    </div>
  )
}
