import React, { useState, useEffect, useContext } from 'react'
import { Link, useLocation } from 'react-router'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { urls } from '@freesewing/config'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { ModalContext } from '@freesewing/react/context/Modal'
import {
  ChatIcon,
  DesignIcon,
  DocsIcon,
  LockIcon,
  RssIcon,
  ShowcaseIcon,
  UserIcon,
  FreeSewingIcon,
  MenuIcon,
} from '@freesewing/react/components/Icon'
import Sidebar from './sidebar.jsx'
import { docsRoutePaths, getSection } from './doc-layout.jsx'

export const NavButton = ({
  href,
  label,
  children,
  onClick = false,
  extraClasses = '',
  active = false,
  toggle = false,
  dense = false,
  external = false,
}) => {
  const location = useLocation()
  const isActive = !external && location.pathname.startsWith(href) && href !== '/'

  const className = `tw:border-0 tw:px-1 tw:lg:px-3 tw:xl:px-4 tw:text-base tw:text-center
    tw:items-center tw:rounded-b-lg tw:grow-0 tw:relative tw:capitalize ${extraClasses}
    tw:flex tw-flex-row tw:gap-2 tw:items-center tw:py-4 tw:px-4
    ${
      isActive
        ? 'tw:bg-primary/20 tw:text-base-content'
        : toggle
          ? 'tw:text-secondary tw:hover:bg-accent tw:hover:text-accent-content'
          : 'tw:text-base-content tw:hover:bg-primary tw:hover:text-primary-content'
    }`

  if (external)
    return (
      <a href={href} className={className} rel="noopener noreferrer">
        {children}
      </a>
    )

  return onClick ? (
    <button {...{ onClick, className }} title={label}>
      {children}
    </button>
  ) : (
    <Link to={href} className={className} title={label}>
      {children}
    </Link>
  )
}

const AccountNavItem = () => {
  const { account } = useAccount()
  const isLoggedIn = Boolean(account?.username)

  return isLoggedIn ? (
    <>
      <NavButton href="/account" icon={UserIcon} label={account.username}>
        <UserIcon /> {account.username}
      </NavButton>
    </>
  ) : (
    <>
      <NavButton href="/signin" icon={LockIcon} label="Sign In">
        <LockIcon /> Sign In
      </NavButton>
    </>
  )
}

export default function Navbar() {
  return (
    <>
      <DesktopNav />
      <MobileNav />
    </>
  )
}

const MobileNavHamButton = ({}) => {
  const { setModal } = useContext(ModalContext)

  return (
    <button
      title="Menu"
      onClick={() =>
        setModal(
          <ModalWrapper justify="start" keepOpenOnClick>
            <MobileNavInner />
          </ModalWrapper>
        )
      }
      className={`tw:border-0 tw:p-2 tw:text-base tw:text-base-content tw:hover:tw-text-secondary`}
    >
      <MenuIcon />
    </button>
  )
}

const MobileNavInner = ({}) => {
  const location = useLocation()
  const section = getSection(location.pathname)

  return (
    <nav className="tw:max-w-md tw:w-full tw:ml-0 tw:h-screen tw:z-50 tw:bg-base-100">
      <div className="tw:w-full tw:p-2 tw:flex tw:flex-row tw:items-center tw:gap-2">
        <MobileNavHamButton />
        <Link
          to="/"
          className="tw:flex tw:flex-row tw:items-center tw:gap-2 tw:mr-4 tw:no-underline tw:text-base-content"
        >
          <FreeSewingIcon className="tw:w-8 tw:h-8 tw:text-primary" />
          <span className="tw:font-black tw:text-xl tw:tracking-tight">FreeSewing</span>
        </Link>
      </div>
      <p>Mobile nav here</p>
      <Sidebar paths={docsRoutePaths} section={section} mobile />
    </nav>
  )
}

const MobileNav = ({}) => (
  <nav className="tw:z-50 tw:bg-base-100 tw:block tw:lg:hidden">
    <div className="tw:w-full tw:p-2 tw:flex tw:flex-row tw:items-center tw:gap-2">
      {/* Hamburger */}
      <MobileNavHamButton />
      <Link
        to="/"
        className="tw:flex tw:flex-row tw:items-center tw:gap-2 tw:mr-4 tw:no-underline tw:text-base-content"
      >
        <FreeSewingIcon className="tw:w-8 tw:h-8 tw:text-primary" />
        <span className="tw:font-black tw:text-xl tw:tracking-tight">FreeSewing</span>
      </Link>
    </div>
  </nav>
)
const DesktopNav = ({}) => (
  <nav className="tw:z-50 tw:bg-base-100 tw:hidden tw:lg:block">
    <div className="tw:max-w-7xl tw:mx-auto tw:px-4 tw:flex tw:flex-row tw:items-center tw:gap-2">
      {/* Logo */}
      <Link
        to="/"
        className="tw:flex tw:flex-row tw:items-center tw:gap-2 tw:mr-4 tw:no-underline tw:text-base-content"
      >
        <FreeSewingIcon className="tw:w-8 tw:h-8 tw:text-primary" />
        <span className="tw:font-black tw:text-xl tw:tracking-tight">FreeSewing</span>
      </Link>

      {/* Navigation left side */}
      <div className="tw:flex tw:flex-row tw:items-center tw:gap-1 tw:flex-1">
        <NavButton href="/designs" icon={DesignIcon} label="Designs">
          <DesignIcon /> Designs
        </NavButton>
        <NavButton href="/docs" icon={DocsIcon} label="Docs">
          <DocsIcon /> Docs
        </NavButton>
        <NavButton href="/showcase" icon={ShowcaseIcon} label="Showcase">
          <ShowcaseIcon /> Showcase
        </NavButton>
        <NavButton href="/blog" icon={RssIcon} label="Blog">
          <RssIcon /> Blog
        </NavButton>
        <NavButton href={urls.social.Forum} icon={ChatIcon} label="Forum" external>
          <ChatIcon /> Forum
        </NavButton>
      </div>

      {/* Navigation right side */}
      <div className="tw:flex tw:flex-row tw:items-center tw:gap-1">
        <AccountNavItem />
      </div>
    </div>
  </nav>
)
