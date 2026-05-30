import React from 'react'
import { SignUpConfirmation } from '@freesewing/react/components/SignUp'

export default function SignUpConfirmPage() {
  return (
    <div className="tw:flex tw:flex-col tw:items-center tw:text-base-content tw:px-4 tw:py-12">
      <div className="tw:max-w-lg tw:w-full">
        <SignUpConfirmation onSuccess={() => (window.location.href = '/welcome')} silent />
      </div>
    </div>
  )
}
