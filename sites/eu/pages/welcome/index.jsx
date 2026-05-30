import React from 'react'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Control } from '@freesewing/react/components/Account'

export default function WelcomeStartPage() {
  return (
    <div className="tw:text-base-content tw:max-w-prose tw:mx-auto tw:my-8 tw:px-4">
      <h1>Welcome</h1>
      <p>We will ask you a few questions to set up your account. This won&apos;t take long.</p>
      <RoleBlock role="user">
        <Control welcome />
      </RoleBlock>
    </div>
  )
}
