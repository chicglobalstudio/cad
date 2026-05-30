import { confirmCheck } from '../SignUp/index.jsx'
// Utils
import { horFlexClasses, horFlexClassesNoSm, getSearchParam, navigate } from '@freesewing/utils'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import React, { useState, useEffect, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Link } from '@freesewing/react/components/Link'
import { Popout } from '@freesewing/react/components/Popout'
import { Spinner } from '@freesewing/react/components/Spinner'
import {
  EmailIcon,
  KeyIcon,
  LockIcon,
  WarningIcon,
  FreeSewingIcon,
  UserIcon,
} from '@freesewing/react/components/Icon'
import { OtpInput, MfaInput, StringInput, PasswordInput } from '@freesewing/react/components/Input'
import { H1 } from '@freesewing/react/components/Heading'
import { EmailHelp } from '@freesewing/react/components/Help'

/*
 *
 * @param {object} props - All React props
 */

/**
 * The SignIn component holds the entire sign-in form
 *
 * @component
 * @param {object} props - All component props
 * @param {function} [props.onSuccess = false] - A method to run when the sign in is successful
 * @param {boolean} [props.silent] - Silently login the user if we have a valid session
 * @returns {JSX.Element}
 */
export const SignIn = ({ onSuccess = false, silent = false }) => {
  const { setAccount, setToken, seenUser, setSeenUser } = useAccount()
  const backend = useBackend()
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [magicLink, setMagicLink] = useState(true)
  const [signInFailed, setSignInFailed] = useState(false)
  const [magicLinkSent, setMagicLinkSent] = useState(false)
  const [seenBefore, setSeenBefore] = useState(false)
  const [mfa, setMfa] = useState(false)
  const [mfaCode, setMfaCode] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined' && signInFailed) {
      window.setTimeout(() => setSignInFailed(false), 1750)
    }
  }, [signInFailed])

  // Avoid SSR rendering mismatch by setting this in effect
  useEffect(() => {
    if (silent) {
      const checkSession = async () => {
        const result = await backend.ping()
        const [status, body] = Array.isArray(result) ? result : [false, false]
        // Silent sign-in succeeded
        if (status === 200) {
          setAccount(body.account)
          setSeenUser(body.account.username)
          setLoadingStatus([true, `Welcome back ${body.account.username}`, true, true])
          // Call the onSuccess handler
          if (typeof onSuccess === 'function') onSuccess(body)
        }
      }
      checkSession()
    }
    if (seenUser) {
      setSeenBefore(seenUser)
      setUsername(seenUser)
    } else {
      setSeenBefore(false)
      setUsername('')
    }
  }, [seenUser])

  const triggerSubmit = (evt) => {
    if (evt.key === 'Enter') signinHandler(evt)
  }

  const signinHandler = async (evt) => {
    evt.preventDefault()
    setLoadingStatus([true, 'Contacting FreeSewing backend'])
    const result = magicLink
      ? await backend.signIn({ username, password: false })
      : await backend.signIn({ username, password, token: mfaCode })
    const [status, body] = Array.isArray(result) ? result : [false, false]
    if (!status) {
      setSignInFailed('Unexpected error when attempting sign-in')
      return setLoadingStatus([
        true,
        'Unexpected error when attempting sign-in. Please report this.',
        true,
        false,
      ])
    }
    // Sign-in succeeded
    if (status === 200) {
      if (magicLink) {
        setLoadingStatus([true, 'Email sent', true, true])
        setMagicLinkSent(true)
      } else {
        setAccount(body.account)
        setToken(body.token)
        setSeenUser(body.account.username)
        setLoadingStatus([true, `Welcome back ${body.account.username}`, true, true])
        // Call the onSuccess handler
        if (typeof onSuccess === 'function') onSuccess(body)
      }
    }
    // Sign-in failed
    if (status === 401) {
      const msg = magicLink ? 'Unable to find this user' : 'Sign-In failed'
      setSignInFailed(msg)
      setLoadingStatus([true, msg, true, false])
    }
    // Bad request
    if (status === 400) {
      let msg
      if (body.error === 'usernameMissing') msg = 'Please provide your username'
      else if (body.error === 'passwordMissing') msg = 'Please provide your password'
      setSignInFailed(msg)
      setLoadingStatus([true, msg, true, false])
    }
    // MFA active
    if (status === 403 && body.error === 'mfaTokenRequired') {
      setMfa(true)
      setLoadingStatus([
        true,
        'Please provide a one-time MFA code, or a backup scratch code',
        true,
        true,
      ])
    }
  }

  const btnClasses = `daisy-btn capitalize w-full mt-4 ${
    signInFailed ? 'daisy-btn-warning' : 'daisy-btn-primary'
  } transition-colors ease-in-out duration-300 ${horFlexClassesNoSm}`
  const noBueno = (
    <>
      <WarningIcon />
      <span className="pl-2">{signInFailed}</span>
      <WarningIcon />
    </>
  )

  if (magicLinkSent)
    return (
      <WrapForm>
        <EmailHelp type="signin" />
        <div className="flex flex-row gap-4 items-center justify-center p-8">
          <button
            className="daisy-btn daisy-btn-outline daisy-btn-sm"
            onClick={() => setMagicLinkSent(false)}
          >
            Back
          </button>
          <Link
            href="/support"
            className="daisy-btn daisy-btn-outline daisy-btn-sm hover:no-underline"
          >
            Contact support
          </Link>
        </div>
      </WrapForm>
    )

  if (mfa)
    return (
      <MfaForm
        {...{ mfaCode, setMfaCode }}
        onSubmit={signinHandler}
        post={
          <div className="flex flex-row gap-4 items-center justify-center p-8">
            <button className="daisy-btn daisy-btn-ghost" onClick={() => setMfa(false)}>
              Back
            </button>
            <Link href="/support" className="daisy-btn daisy-btn-ghost">
              Contact support
            </Link>
          </div>
        }
      />
    )

  return (
    <WrapForm>
      <H1>{seenBefore ? `Welcome back ${seenUser}` : 'Welcome'}</H1>
      <fieldset className="daisy-fieldset border-base-300 border rounded-box p-4 mb-4">
        <legend className="daisy-fieldset-legend">Sign in to FreeSewing</legend>
        {!seenBefore && (
          <StringInput
            label="Your Email address or Username"
            update={setUsername}
            placeholder="Your Email address or Username"
            value={username}
            valid={(val) => val.length > 1}
          />
        )}
        {magicLink ? (
          <button
            className={`${btnClasses} daisy-btn-lg`}
            tabIndex="-1"
            role="button"
            onClick={signinHandler}
          >
            {signInFailed ? (
              noBueno
            ) : (
              <>
                <span className="hidden lg:block">
                  <EmailIcon />
                </span>
                <span className="pl-2">Send Authentication Code</span>
                <span className="hidden lg:block">
                  <KeyIcon />
                </span>
              </>
            )}
          </button>
        ) : (
          <>
            <PasswordInput
              label="Your Password"
              update={setPassword}
              current={password}
              valid={(val) => val.length > 0}
              onKeyDown={triggerSubmit}
            />
            <button className={btnClasses} tabIndex="-1" role="button" onClick={signinHandler}>
              {signInFailed ? (
                noBueno
              ) : (
                <>
                  <span className="hidden lg:block">
                    <KeyIcon />
                  </span>
                  <span className="pl-2">Sign in</span>
                  <span className="hidden lg:block">
                    <LockIcon />
                  </span>
                </>
              )}
            </button>
          </>
        )}
        <button
          className={`block md:flex md:flex-row md:justify-between md:items-center daisy-btn daisy-btn-primary daisy-btn-outline w-full mt-1`}
          onClick={() => setMagicLink(!magicLink)}
        >
          <span className="hidden lg:block">{magicLink ? <LockIcon /> : <EmailIcon />}</span>
          {magicLink ? 'Sign in with password' : 'Send Authentication Codee'}
          <span className="hidden lg:block">{magicLink ? <KeyIcon /> : <EmailIcon />}</span>
        </button>
      </fieldset>
      {seenBefore ? (
        <button
          className={`${horFlexClasses} daisy-btn daisy-btn-neutral daisy-btn-outline mt-2 w-full`}
          onClick={() => setSeenUser(false)}
        >
          <UserIcon />
          Sign in as a different user
        </button>
      ) : (
        <Link
          className={`${horFlexClasses} daisy-btn daisy-btn-lg daisy-btn-neutral mt-2 hover:text-neutral-content hover:no-underline`}
          href="/signup"
        >
          <span className="text-neutral-content">
            <FreeSewingIcon className="h-8 w-8" />
          </span>
          <span className="text-neutral-content">Sign up here</span>
        </Link>
      )}
    </WrapForm>
  )
}

const WrapForm = ({ children }) => <div className="text-center py-12">{children}</div>

const MfaForm = ({ mfaCode, setMfaCode, onSubmit, post = [] }) => (
  <WrapForm>
    <H1>MFA Code</H1>
    <p className="text-inherit text-lg text-center">
      Please provide a one-time MFA code, or a backup scratch code
    </p>
    <MfaInput
      label="Please provide a one-time MFA code, or a backup scratch code"
      update={setMfaCode}
      value={mfaCode}
    />
    <button
      className={`daisy-btn capitalize w-full mt-4 daisy-btn-primary ${horFlexClassesNoSm}`}
      tabIndex="-1"
      role="button"
      onClick={onSubmit}
    >
      <span className="hidden lg:block">
        <KeyIcon />
      </span>
      <span className="pl-2">Sign In</span>
      <span className="hidden lg:block">
        <LockIcon />
      </span>
    </button>
    {post}
  </WrapForm>
)

/**
 * A component to handle the confirmation URL for a passwordless login link (aka magic link).
 *
 * @component
 * @param {object} props - All component props
 * @param {function} [props.onSuccess = false] - A method to run when the sign in is successful
 * @returns {JSX.Element}
 */
export const SignInConfirmation = ({ onSuccess = false }) => {
  // State
  const [error, setError] = useState(false)
  const [id, setId] = useState()
  const [check, setCheck] = useState()
  const [checkConfirmed, setCheckConfirmed] = useState()
  const [mfa, setMfa] = useState()
  const [mfaCode, setMfaCode] = useState()

  // Hooks
  const { setAccount, setToken } = useAccount()
  const backend = useBackend()

  // Context
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  // Effects
  useEffect(() => {
    const newId = getSearchParam('id')
    if (!newId) setError('noId')
    if (newId !== id) setId(newId)
  }, [id])

  useEffect(() => {
    // Call async method
    if (id && check && checkConfirmed) getConfirmation()
  }, [id, check, checkConfirmed])

  // Gets the confirmation
  const getConfirmation = async () => {
    setLoadingStatus([true, 'Contacting the backend', true, true])
    // Reach out to backend
    const [status, body] = await backend.signInFromLink({ id, check, token: mfaCode })

    // If it works, store account, which runs the onSuccess handler
    if (body.token) return storeAccount(body)
    // If it did not work, perhaps we need to handle MFA?
    if (status === 403 && body.error === 'mfaTokenRequired') {
      setMfa(true)
      setLoadingStatus([
        true,
        'Please provide a one-time MFA code, or a backup scratch code',
        true,
        true,
      ])
      return
    }
    // If we get here, we're not sure what's wrong
    if (body.error) return setError(body.error)
    return setError(true)
  }

  // Updates the (local) account data
  const storeAccount = async (data) => {
    if (data?.token && data?.account) {
      setToken(data.token)
      setAccount(data.account)
      if (typeof onSuccess === 'function') onSuccess(data)
      else navigate('/account', true)
    } else {
      setError(data)
    }
  }

  const checkOtp = (val) => {
    setCheck(val)
    confirmCheck(backend, id, val, setCheckConfirmed)
  }

  // Short-circuit errors
  if (error === 'noId')
    return (
      <Popout type="error" title="Invalid Sign In URL">
        You seem to have arrived on this page in a way that is not supported
      </Popout>
    )

  // Prompt for the check
  if (!check || !checkConfirmed)
    return (
      <>
        <h1 className="mt-24">Enter your one-time code</h1>
        <OtpInput onComplete={checkOtp} valid={checkConfirmed} />
        {check && check.length === 4 ? null : (
          <p>Enter the 4-digit one-time code that was included in the email.</p>
        )}
      </>
    )

  if (error && mfa)
    return error === 'signInFailed' ? (
      <>
        <MfaForm {...{ mfaCode, setMfaCode }} onSubmit={getConfirmation} />
        <Popout type="warning" title="Sign In Failed">
          <p>Your one-time token is either invalid of expired.</p>
        </Popout>
      </>
    ) : (
      <>
        <MfaForm {...{ mfaCode, setMfaCode }} onSubmit={getConfirmation} />
        <p>This error is unexpected. Please report this.</p>
      </>
    )

  // Show MFA input if required
  if (mfa) return <MfaForm {...{ mfaCode, setMfaCode }} onSubmit={getConfirmation} />

  // If we do not (yet) have the data, show a loader
  if (!id || !check)
    return (
      <>
        <h1>One moment please</h1>
        <Spinner className="w-8 h-8 m-auto animate-spin" />
      </>
    )

  return (
    <p>
      This should never get rendered. Please report this with error code:
      signin-confirmation-fallthrough.
    </p>
  )
}
