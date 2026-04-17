// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import React, { useState, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { NoIcon, OkIcon } from '@freesewing/react/components/Icon'
import { ListInput } from '@freesewing/react/components/Input'

const strings = {
  yes: {
    title: 'Show the sidebar',
    desc: 'The sidebar provides quick access to options in the pattern editor.',
  },
  no: {
    title: 'Hide the sidebar',
    desc: 'Hiding the sidebar gives you more screen real estate for the pattern.',
  },
}

/**
 * A component to manage the user's sidebar preference
 *
 * @component
 * @returns {JSX.Element}
 */
export const Sidebar = () => {
  // Hooks
  const { account, setAccount } = useAccount()
  const { setLoadingStatus } = useContext(LoadingStatusContext)
  const backend = useBackend()

  // State
  const [selection, setSelection] = useState(account?.sidebar ? 'yes' : 'no')

  // Helper method to update account
  const update = async (val) => {
    if (val !== selection) {
      setLoadingStatus([true, 'Saving sidebar preference'])
      const [status, body] = await backend.updateAccount({
        sidebar: val === 'yes',
      })
      if (status === 200 && body.result === 'success') {
        setAccount(body.account)
        setSelection(val)
        setLoadingStatus([true, 'Sidebar preference updated', true, true])
      } else setLoadingStatus([true, 'Something went wrong. Please report this', true, true])
    }
  }

  return (
    <div className="tw:w-full">
      <ListInput
        id="account-sidebar"
        label="Do you want to show the sidebar?"
        list={['yes', 'no'].map((val) => ({
          val,
          label: (
            <div className="tw:flex tw:flex-row tw:items-center tw:w-full tw:justify-between">
              <span>{strings[val].title}</span>
              {val === 'yes' ? (
                <OkIcon className="tw:w-8 tw:h-8 tw:text-success" stroke={4} />
              ) : (
                <NoIcon className="tw:w-8 tw:h-8 tw:text-error" stroke={3} />
              )}
            </div>
          ),
          desc: strings[val].desc,
        }))}
        current={selection}
        update={update}
      />
    </div>
  )
}
