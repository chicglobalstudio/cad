import React from 'react'
import { Link } from 'react-router'
import { urls } from '@freesewing/config'

const FooterSection = ({ title, links }) => (
  <div>
    <h3 className="font-bold text-sm uppercase tracking-wide mb-3 opacity-60">{title}</h3>
    <ul className="space-y-2">
      {links.map(({ label, href, external }) => (
        <li key={label}>
          {external || (href && (href.startsWith('http') || href.startsWith('//'))) ? (
            <a
              href={href}
              className="text-sm opacity-80 hover:opacity-100 no-underline hover:underline"
            >
              {label}
            </a>
          ) : (
            <Link
              to={href}
              className="text-sm opacity-80 hover:opacity-100 no-underline hover:underline"
            >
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
      { label: 'FreeSewing Documentation', href: '/docs' },
      { label: 'FreeSewing Showcase', href: '/showcase' },
      { label: 'FreeSewing Blog', href: '/blog' },
      { label: 'FreeSewing Editor', href: '/editor' },
    ],
  },
  {
    title: 'Help & Support',
    links: [
      { label: 'About FreeSewing', href: '/docs/about' },
      { label: 'Getting Started', href: '/docs/about' },
      { label: 'Frequently Asked Questions', href: '/docs/about/faq' },
      { label: 'Power Tools', href: '/tools' },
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

export const Footer = () => (
  <footer className="bg-base-100 border-t border-neutral mt-auto">
    <div className="bg-neutral/10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {sections.map((section) => (
            <FooterSection key={section.title} {...section} />
          ))}
        </div>
        <div className="border-t border-base-300 pt-6 text-sm opacity-60">
          <p className="text-center">
            <a href={urls.website + '/'} className="font-bold no-underline hover:underline">
              FreeSewing
            </a>{' '}
            is brought to you by{' '}
            <a
              href="https://codeberg.org/joostdecock"
              className="font-bold no-underline hover:underline"
            >
              Joost De Cock
            </a>{' '}
            and{' '}
            <a
              href="https://codeberg.org/freesewing/freesewing/src/branch/develop/CONTRIBUTORS.md"
              className="font-bold no-underline hover:underline"
            >
              contributors
            </a>{' '}
            with the financial support of{' '}
            <Link to="/patrons/join" className="font-bold no-underline hover:underline">
              our patrons
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  </footer>
)
