import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { urls } from '@freesewing/config'
import {
  ChatIcon,
  DesignIcon,
  DocsIcon,
  LockIcon,
  RssIcon,
  ShowcaseIcon,
  UserIcon,
  FreeSewingIcon,
} from '@freesewing/react/components/Icon'

const NavItem = ({ href, icon: Icon, label, external = false }) => {
  const location = useLocation()
  const isActive = !external && location.pathname.startsWith(href) && href !== '/'

  const inner = (
    <div className="tw:flex tw:flex-row tw:gap-2 tw:items-center">
      <Icon className="tw:w-5 tw:h-5" />
      <span className="tw:hidden tw:lg:inline">{label}</span>
    </div>
  )

  const cls = `tw:daisy-btn tw:daisy-btn-ghost tw:hover:no-underline tw:hover:text-base-content no-hover-decoration ${isActive ? 'tw:text-primary' : ''}`

  if (external) {
    return (
      <a href={href} className={cls} rel="noopener noreferrer">
        {inner}
      </a>
    )
  }

  return (
    <Link to={href} className={cls}>
      {inner}
    </Link>
  )
}

const AccountNavItem = () => {
  const { account } = useAccount()
  const isLoggedIn = Boolean(account?.username)

  return isLoggedIn ? (
    <NavItem href="/account" icon={UserIcon} label={account.username} />
  ) : (
    <NavItem href="/signin" icon={LockIcon} label="Sign In" />
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="tw:sticky tw:top-0 tw:z-50 tw:bg-base-100 tw:border-b tw:border-base-300 tw:shadow-sm">
      <div className="tw:max-w-7xl tw:mx-auto tw:px-4 tw:flex tw:flex-row tw:items-center tw:h-16 tw:gap-2">
        {/* Logo */}
        <Link to="/" className="tw:flex tw:flex-row tw:items-center tw:gap-2 tw:mr-4 tw:no-underline tw:text-base-content">
          <FreeSewingIcon className="tw:w-8 tw:h-8 tw:text-primary" />
          <span className="tw:font-black tw:text-xl tw:tracking-tight">FreeSewing</span>
        </Link>

        {/* Desktop nav */}
        <div className="tw:flex tw:flex-row tw:items-center tw:gap-1 tw:flex-1">
          <NavItem href="/designs" icon={DesignIcon} label="Designs" />
          <NavItem href="/docs" icon={DocsIcon} label="Docs" />
          <NavItem href="/showcase" icon={ShowcaseIcon} label="Showcase" />
          <NavItem href="/blog" icon={RssIcon} label="Blog" />
          <NavItem href={urls.social.Forum} icon={ChatIcon} label="Forum" external />
        </div>

        {/* Right side */}
        <div className="tw:flex tw:flex-row tw:items-center tw:gap-1">
          <AccountNavItem />
        </div>
      </div>
    </nav>
  )
}
