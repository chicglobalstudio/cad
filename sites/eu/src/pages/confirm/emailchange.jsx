import React from 'react'
import { EmailChangeConfirmation } from '@freesewing/react/components/Account'

export default function EmailChangePage() {
  return (
    <div className="tw:flex tw:flex-col tw:items-center tw:text-base-content tw:px-4 tw:py-12">
      <div className="tw:max-w-lg tw:w-full">
        <EmailChangeConfirmation onSuccess={() => (window.location.href = '/account')} />
      </div>
    </div>
  )
}
