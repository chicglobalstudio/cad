import React from 'react'
import { SignIn } from '@freesewing/react/components/SignIn'

export default function SignInPage() {
  return (
    <div className="tw:flex tw:flex-col tw:items-center tw:text-base-content tw:px-4 tw:py-12">
      <div className="tw:max-w-lg tw:w-full">
        <SignIn onSuccess={() => (window.location.href = '/account')} silent />
      </div>
    </div>
  )
}
