import React from 'react'
import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="tw:max-w-xl tw:mx-auto tw:px-4 tw:py-24 tw:text-center">
      <h1 className="tw:text-8xl tw:font-black tw:tracking-tighter tw:mb-4">404</h1>
      <h2 className="tw:text-2xl tw:font-semibold tw:mb-4">Page Not Found</h2>
      <p className="tw:text-lg tw:opacity-70 tw:mb-8">
        The page you were looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="tw:daisy-btn tw:daisy-btn-primary"
      >
        Go Home
      </Link>
    </div>
  )
}
