// Dependencies
import { validateEmail, validateTld, getSearchParam, navigate } from '@freesewing/utils'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import React, { useState, useContext, useEffect } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Link as WebLink } from '@freesewing/react/components/Link'
import { SaveIcon } from '@freesewing/react/components/Icon'
import { EmailInput, OtpInput } from '@freesewing/react/components/Input'
import { Popout } from '@freesewing/react/components/Popout'
import { Spinner } from '@freesewing/react/components/Spinner'
import { confirmCheck } from '@freesewing/react/components/SignUp'

/**
 * A component to manage the user's email address
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @returns {JSX.Element}
 */
export const Email = ({ Link = false }) => {
  if (!Link) Link = WebLink

  // Hooks
  const { account, setAccount } = useAccount()
  const backend = useBackend()
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  // State
  const [email, setEmail] = useState(account.email)
  const [changed, setChanged] = useState(false)

  // Helper method to update account
  const save = async () => {
    setLoadingStatus([true, 'Updating email address'])
    const [status, body] = await backend.updateAccount({ email })
    if (status === 200 && body.result === 'success') {
      setAccount(body.account)
      setChanged(true)
      setLoadingStatus([true, 'Email change initiated', true, true])
    } else setLoadingStatus([true, 'Something went wrong. Please report this', true, true])
  }

  // Is email valid?
  const valid = (validateEmail(email) && validateTld(email)) || false

  return (
    <div className="w-full">
      {changed ? (
        <Popout type="note">
          <h3>Please confirm this change</h3>
          <p>
            We have sent an E-mail to your new address to confirm this change. Please click the link
            in that message to finalize this change.
          </p>
        </Popout>
      ) : (
        <>
          <EmailInput
            id="account-email"
            label="Email Address"
            placeholder="example@freesewing.eu"
            update={setEmail}
            labelBL="You will need to confirm that you can receive email at this address"
            current={email}
            original={account.email}
            valid={() => valid}
          />
          <p className="text-right">
            <button
              className="btn btn-primary w-full lg:w-auto mt-8"
              onClick={save}
              disabled={!valid || email.toLowerCase() === account.email}
            >
              <SaveIcon /> Update Email Address
            </button>
          </p>
        </>
      )}
    </div>
  )
}

/**
 * A component to render the confirmation after changing the user's email
 *
 * @component
 * @param {object} props - All component props
 * @param {function} [props.onSuccess = false] - A method to call after the email is changed
 * @returns {JSX.Element}
 */
export const EmailChangeConfirmation = ({ onSuccess = false, id }) => {
  // State
  const [error, setError] = useState(false)
  const [check, setCheck] = useState()
  const [checkConfirmed, setCheckConfirmed] = useState()
  const [valid, setValid] = useState(null)

  // Hooks
  const { setAccount } = useAccount()
  const backend = useBackend()

  // Context
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  // This does all the work
  const confirmEmailChange = async (val) => {
    setLoadingStatus([true, 'Contacting backend'])
    setCheck(val)
    let result
    try {
      // Check the confirmation
      result = await backend.getConfirmation({ id, check: val })
    } catch (err) {
      console.log(err)
      return false
    }
    if (result[0] === 200 && result[1]?.result === 'success') {
      setValid(true)
      setLoadingStatus([true, 'Updating E-mail address'])
      // Update the account
      result = await backend.updateAccount({
        confirm: 'emailchange',
        confirmation: id,
        check: val,
      })
      if (result[0] === 200 && result[1]?.result === 'success') {
        setAccount(result[1].account)
        setLoadingStatus([true, 'Email updated', true, true])
        if (typeof onSuccess === 'function') onSuccess()
      } else setLoadingStatus([true, 'Something went wrong. Please report this', true, true])
    } else {
      setValid(false)
      setLoadingStatus([true, 'Failed to validate confirmation code', true, true])
    }
  }

  // Short-circuit errors
  if (error === 'noId')
    return (
      <Popout type="error" title="Invalid Confirmation URL">
        You seem to have arrived on this page in a way that is not supported
      </Popout>
    )

  if (error)
    return (
      <Popout type="error" title="Error">
        {typeof error === 'string' ? error : 'This error is unexpected. Please report this.'}
      </Popout>
    )

  // Prompt for the check
  if (!check || !checkConfirmed)
    return (
      <div className="prose w-full">
        <h1 className="mt-24">Enter your confirmation code</h1>
        <OtpInput onComplete={(val) => confirmEmailChange(val)} valid={valid} />
        {check && check.length === 4 ? null : (
          <p>Enter the 4-digit confirmation code that was included in the email.</p>
        )}
      </div>
    )

  return (
    <div className="prose">
      <h1>One moment please</h1>
      <Spinner className="w-8 h-8 m-auto animate-spin" />
    </div>
  )
}
