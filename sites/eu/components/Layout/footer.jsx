import React from 'react'
import { Link } from 'react-router'
import { urls } from '@freesewing/config'
import { MastodonIcon, ChatIcon } from '@freesewing/react/components/Icon'

const FooterSection = ({ title, links }) => (
  <div>
    <h3 className="font-bold text-sm uppercase tracking-wide mb-3 opacity-60">{title}</h3>
    <ul className="space-y-2">
      {links.map(({ label, href, external }) =>
        href ? (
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
        ) : (
          label
        )
      )}
    </ul>
  </div>
)

const sections = [
  {
    title: 'Website sections',
    links: [
      { label: 'FreeSewing Blog', href: '/blog' },
      { label: 'FreeSewing Editor', href: '/editor' },
      { label: 'FreeSewing Designs', href: '/designs' },
      { label: 'FreeSewing Showcase', href: '/showcase' },
      { label: 'FreeSewing Documentation', href: '/docs' },
    ],
  },
  {
    title: 'Info & Support',
    links: [
      { label: 'Support', href: '/support' },
      { label: 'Power Tools', href: '/tools' },
      { label: 'Getting Started', href: '/docs/about' },
      { label: 'About FreeSewing', href: '/docs/about' },
      { label: 'Frequently Asked Questions', href: '/docs/about/faq' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Where to find us', href: '/support' },
      { label: 'Community standards', href: '/docs/about/community-standards' },
      { label: 'Source code on Codeberg', href: urls.monorepo, external: true },
      {
        label: 'Contributor code of conduct',
        href: 'https://freesewing.dev/guides/code-of-conduct/',
        external: true,
      },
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
