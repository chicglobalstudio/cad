import React from 'react'
import { Link } from 'react-router'
import { urls } from '@freesewing/config'

const FooterSection = ({ title, links }) => (
  <div>
    <h3 className="tw:font-bold tw:text-sm tw:uppercase tw:tracking-wide tw:mb-3 tw:opacity-60">{title}</h3>
    <ul className="tw:space-y-2">
      {links.map(({ label, href, external }) => (
        <li key={label}>
          {external || (href && (href.startsWith('http') || href.startsWith('//'))) ? (
            <a href={href} className="tw:text-sm tw:opacity-80 tw:hover:opacity-100 tw:no-underline hover:tw:underline">
              {label}
            </a>
          ) : (
            <Link to={href} className="tw:text-sm tw:opacity-80 tw:hover:opacity-100 tw:no-underline hover:tw:underline">
              {label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  </div>
)

const sections = [
  {
    title: 'Sections',
    links: [
      { label: 'FreeSewing Designs', href: '/designs' },
      { label: 'FreeSewing Showcase', href: '/showcase' },
      { label: 'FreeSewing Blog', href: '/blog' },
      { label: 'FreeSewing Editor', href: '/editor' },
      { label: 'Curated Measurements Sets', href: '/curated-sets' },
    ],
  },
  {
    title: 'Help & Support',
    links: [
      { label: 'About FreeSewing', href: '/docs/about' },
      { label: 'Getting Started', href: '/docs/about' },
      { label: 'Frequently Asked Questions', href: '/docs/about/faq' },
      { label: 'Documentation', href: '/docs' },
      { label: 'Need Help?', href: '/support' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'FreeSewing.eu', href: urls.website, external: true },
      { label: 'FreeSewing.dev', href: 'https://freesewing.dev/', external: true },
      { label: 'FreeSewing.social', href: urls.social.Mastodon, external: true },
      { label: 'Code on Codeberg', href: urls.monorepo, external: true },
      { label: 'FreeSewing Revenue Pledge 💜', href: '/docs/about/pledge' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="tw:bg-base-200 tw:border-t tw:border-base-300 tw:mt-auto">
      <div className="tw:max-w-7xl tw:mx-auto tw:px-4 tw:py-12">
        <div className="tw:grid tw:grid-cols-1 tw:md:grid-cols-3 tw:gap-8 tw:mb-8">
          {sections.map((section) => (
            <FooterSection key={section.title} {...section} />
          ))}
        </div>
        <div className="tw:border-t tw:border-base-300 tw:pt-6 tw:text-sm tw:opacity-60">
          <p>
            <a href={urls.website + '/'} className="tw:font-bold tw:no-underline hover:tw:underline">
              FreeSewing
            </a>{' '}
            is brought to you by{' '}
            <a href="https://codeberg.org/joostdecock" className="tw:font-bold tw:no-underline hover:tw:underline">
              Joost De Cock
            </a>{' '}
            and{' '}
            <a
              href="https://codeberg.org/freesewing/freesewing/src/branch/develop/CONTRIBUTORS.md"
              className="tw:font-bold tw:no-underline hover:tw:underline"
            >
              contributors
            </a>{' '}
            with the financial support of{' '}
            <Link to="/patrons/join" className="tw:font-bold tw:no-underline hover:tw:underline">
              our patrons
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
