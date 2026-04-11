import React from 'react'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Bio } from '@freesewing/react/components/Account'

export default function WelcomeBioPage() {
  return (
    <div className="tw:text-base-content tw:max-w-prose tw:mx-auto tw:my-8 tw:px-4 tw:w-full">
      <RoleBlock role="user">
        <Bio welcome />
      </RoleBlock>
    </div>
  )
}
