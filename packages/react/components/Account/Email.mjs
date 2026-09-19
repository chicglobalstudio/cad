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
import { confirmCheck } from '../SignUp/index.mjs'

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
    <div className="tw:w-full">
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
          <p className="tw:text-right">
            <button
              className="tw:daisy-btn tw:daisy-btn-primary tw:w-full tw:lg:w-auto tw:mt-8"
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
export const EmailChangeConfirmation = ({ onSuccess = false }) => {
  // State
  const [error, setError] = useState(false)
  const [id, setId] = useState()
  const [check, setCheck] = useState()
  const [checkConfirmed, setCheckConfirmed] = useState()

  // Hooks
  const { setAccount } = useAccount()
  const backend = useBackend()

  // Context
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  // Effects
  useEffect(() => {
    const newId = getSearchParam('id')
    const newCheck = getSearchParam('check')
    if (!newId) setError('noId')
    if (newId !== id) setId(newId)
    if (newCheck && newCheck !== check) {
      setCheck(newCheck)
      confirmCheck(backend, newId || id, newCheck, setCheckConfirmed)
    }
  }, [id, check])

  useEffect(() => {
    // Call async method
    if (id && check && checkConfirmed) getConfirmation()
  }, [id, check, checkConfirmed])

  // Gets the confirmation
  const getConfirmation = async () => {
    setLoadingStatus([true, 'Contacting the backend', true, true])
    // Reach out to backend
    const [status, body] = await backend.updateAccount({
      confirm: 'emailchange',
      confirmation: id,
      check,
    })

    // If it works, store account, which runs the onSuccess handler
    if (status === 200 && body.result === 'success' && body.account) return storeAccount(body)
    // If we get here, we're not sure what's wrong
    if (body.error) return setError(body.error)
    return setError(true)
  }

  // Updates the (local) account data
  const storeAccount = async (data) => {
    if (data?.account) {
      setAccount(data.account)
      setLoadingStatus([true, 'Email change completed', true, true])
      if (typeof onSuccess === 'function') onSuccess(data)
      else navigate('/account', true)
    } else {
      setError(data)
      setLoadingStatus([true, 'Something went wrong. Please report this', true, true])
    }
  }

  const checkOtp = (val) => {
    setCheck(val)
    confirmCheck(backend, id, val, setCheckConfirmed)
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
      <>
        <h1 className="tw:mt-24">Enter your confirmation code</h1>
        <OtpInput onComplete={checkOtp} valid={checkConfirmed} />
        {check && check.length === 4 ? null : (
          <p>Enter the 4-digit confirmation code that was included in the email.</p>
        )}
      </>
    )

  return (
    <>
      <h1>One moment please</h1>
      <Spinner className="tw:w-8 tw:h-8 tw:m-auto tw:animate-spin" />
    </>
  )
}
