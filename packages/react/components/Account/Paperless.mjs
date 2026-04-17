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
    title: 'Enable paperless patterns',
    desc: 'Paperless patterns include all the necessary information to assemble the pattern without printing it.',
  },
  no: {
    title: 'Disable paperless patterns',
    desc: 'You will receive the standard pattern files for printing.',
  },
}

/**
 * A component to manage the user's paperless pattern preference
 *
 * @component
 * @returns {JSX.Element}
 */
export const Paperless = () => {
  // Hooks
  const { account, setAccount } = useAccount()
  const { setLoadingStatus } = useContext(LoadingStatusContext)
  const backend = useBackend()

  // State
  const [selection, setSelection] = useState(account?.paperless ? 'yes' : 'no')

  // Helper method to update account
  const update = async (val) => {
    if (val !== selection) {
      setLoadingStatus([true, 'Saving paperless preference'])
      const [status, body] = await backend.updateAccount({
        paperless: val === 'yes',
      })
      if (status === 200 && body.result === 'success') {
        setAccount(body.account)
        setSelection(val)
        setLoadingStatus([true, 'Paperless preference updated', true, true])
      } else setLoadingStatus([true, 'Something went wrong. Please report this', true, true])
    }
  }

  return (
    <div className="tw:w-full">
      <ListInput
        id="account-paperless"
        label="Do you want to use paperless patterns by default?"
        list={['no', 'yes'].map((val) => ({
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
