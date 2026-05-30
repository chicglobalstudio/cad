import React from 'react'
import { SignInConfirmation } from '@freesewing/react/components/SignIn'

export default function SignInConfirmPage() {
  return (
    <div className="tw:flex tw:flex-col tw:items-center tw:text-base-content tw:px-4 tw:py-12">
      <div className="tw:max-w-lg tw:w-full">
        <SignInConfirmation onSuccess={() => (window.location.href = '/account')} />
      </div>
    </div>
  )
}
