// Dependencies
import { domains } from '@freesewing/config'
import { validateEmail, validateTld, getSearchParam } from '@freesewing/utils'

// Hooks
import React, { useState, useContext, useEffect } from 'react'
import { useBackend } from '@freesewing/react/hooks/useBackend'

// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
import { ModalContext } from '@freesewing/react/context/Modal'

// Components
import { Link as DfltLink } from '@freesewing/react/components/Link'
import { LeftIcon, HelpIcon, KeyIcon, EmailIcon } from '@freesewing/react/components/Icon'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { EmailInput, OtpInput } from '@freesewing/react/components/Input'
import { IconButton } from '@freesewing/react/components/Button'
import { Spinner } from '@freesewing/react/components/Spinner'
import { Consent } from '@freesewing/react/components/Consent'
import { Popout } from '@freesewing/react/components/Popout'
import { NumberCircle } from '@freesewing/react/components/Number'
import { MiniTip } from '@freesewing/react/components/Mini'

/**
 * The SignUp component holds the entire sign-up form
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.embed = false] - Set this tot rue to use a H2 level heading instead of H1 so the form can be embedded in an existing page
 * @returns {JSX.Element}
 */
export const SignUp = ({ embed = false, Link = false }) => {
  // Allow passing in a Link component
  if (!Link) Link = DfltLink

  // State
  const [email, setEmail] = useState('')
  const [emailValid, setEmailValid] = useState(false)
  const [result, setResult] = useState(false)

  // Hooks
  const backend = useBackend()

  // Context
  const { setModal } = useContext(ModalContext)
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  const updateEmail = (value) => {
    setEmail(value)
    const valid = (validateEmail(value) && validateTld(value)) || false
    setEmailValid(valid === true ? true : false)
  }

  const signupHandler = async (evt) => {
    evt.preventDefault()
    if (!emailValid) {
      setLoadingStatus([true, 'Please provide a valid email address', true, false])
      return
    }
    const [status, body] = await backend.signUp({ email })
    if (status === 201 && body.result === 'created') setResult('success')
    else if (status === 429) {
      setModal(
        <ModalWrapper bg="bg-base-100 lg:bg-base-300">
          <div className="bg-base-100 rounded-lg p-4 lg:px-8 max-w-xl">
            <h3>Your sign up request was rate limited</h3>
            <p className="text-lg">
              The backend returned status code 429 <b>Too Many Requests</b>
            </p>
            <p className="text-lg">
              This indicates that your request was <em>rate limited</em>. In other words, you have
              sent too many sign up requests in a short period of time.
            </p>
            <p>
              Your rate limits will be reset after a cooldown period, then you can try again. Note
              that this is not an error, but a deliberate throttling of sign up requests to fight
              bots and abuse.
            </p>
            <div className="flex flex-row gap-4 items-center justify-center p-8 flex-wrap">
              <IconButton onClick={() => setResult(false)} Link={Link}>
                <LeftIcon />
                Back
              </IconButton>
            </div>
          </div>
        </ModalWrapper>
      )
    } else {
      setModal(
        <ModalWrapper bg="bg-base-100 lg:bg-base-300">
          <div className="bg-base-100 rounded-lg p-4 lg:px-8 max-w-xl lg:shadow-lg">
            <h3>An error occured while trying to process your request</h3>
            <p className="text-lg">
              Unfortunately, we cannot recover from this error, we need a human being to look into
              this.
            </p>
            <p className="text-lg">
              Feel free to try again, or reach out to support so we can assist you.
            </p>
            <div className="flex flex-row gap-4 items-center justify-center p-8 flex-wrap">
              <IconButton onClick={() => setResult(false)} Link={Link}>
                <LeftIcon />
                Back
              </IconButton>
              <IconButton href="/support" className="btn-outline" Link={Link}>
                <HelpIcon />
                Contact support
              </IconButton>
            </div>
          </div>
        </ModalWrapper>
      )
    }
  }

  const Heading = embed
    ? ({ children }) => <h2 className="text-inherit">{children}</h2>
    : ({ children }) => <h1 className="text-inherit">{children}</h1>

  return (
    <div className="w-full">
      <Heading className="text-inherit">
        {result ? (
          result === 'success' ? (
            <span>Now check your inbox</span>
          ) : (
            <span>An error occured while trying to process your request</span>
          )
        ) : (
          <span>Join FreeSewing</span>
        )}
      </Heading>

      {result ? (
        result === 'success' ? (
          <>
            <EmailHelp type="signup" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-8">
              <IconButton onClick={() => setResult(false)} Link={Link}>
                <LeftIcon />
                Back
              </IconButton>
              <IconButton href="/support" className="btn btn-primary btn-outline" Link={Link}>
                <HelpIcon />
                Contact support
              </IconButton>
            </div>
          </>
        ) : (
          <>
            <p className="text-inherit text-lg">
              Unfortunately, we cannot recover from this error, we need a human being to look into
              this.
            </p>
            <p className="text-inherit text-lg">
              Feel free to try again, or reach out to support so we can assist you.
            </p>
            <div className="flex flex-row gap-4 items-center justify-center p-8">
              <button className="btn btn-ghost" onClick={() => setResult(false)}>
                Back
              </button>
              <Link href="/support" className="btn btn-ghost">
                Contact support
              </Link>
            </div>
          </>
        )
      ) : (
        <>
          <fieldset className="fieldset border-base-300 border rounded-box p-4 mb-4">
            <legend className="fieldset-legend">Join FreeSewing</legend>
            <form onSubmit={signupHandler}>
              <EmailInput
                id="signup-email"
                label="Your Email Address"
                current={email}
                original={''}
                valid={() => emailValid}
                placeholder="scritchies@cat.co"
                update={updateEmail}
              />
              <button
                onClick={signupHandler}
                btnProps={{ type: 'submit' }}
                className="btn btn-primary w-full grow mt-2 flex flex-row items-center"
              >
                <EmailIcon />
                <span className="grow text-right">Send me an invite</span>
              </button>
            </form>
          </fieldset>
          <Link
            href="/signin"
            className="btn btn-lg btn-primary btn-outline mt-4 w-full flex flex-row w-full items-center"
          >
            <span className="hidden md:block">
              <KeyIcon className="h-8 w-8" />
            </span>
            <span className="grow w-full text-right font-bold">Sign in here</span>
          </Link>
        </>
      )}
    </div>
  )
}

/**
 * A component to handle the confirmation URL for a passwordless signup link (aka magic link).
 *
 * @component
 * @param {object} props - All component props
 * @returns {JSX.Element}
 */
export const SignUpConfirmation = () => {
  // State
  const [id, setId] = useState()
  const [error, setError] = useState(false)
  const [check, setCheck] = useState()
  const [checkConfirmed, setCheckConfirmed] = useState()

  // Hooks
  const backend = useBackend()

  // Effects
  useEffect(() => {
    const newId = getSearchParam('id')
    if (!newId) setError('noId')
    if (newId !== id) setId(newId)
  }, [id])

  const checkOtp = (val) => {
    setCheck(val)
    confirmCheck(backend, id, val, setCheckConfirmed)
  }

  // Short-circuit errors
  if (error === 'noId')
    return (
      <Popout type="error" title="Invalid Sign Up URL">
        You seem to have arrived on this page in a way that is not supported
      </Popout>
    )

  // Prompt for the check
  if (!check || !checkConfirmed)
    return (
      <>
        <h1 className="mt-24">Enter your confirmation code</h1>
        <OtpInput onComplete={checkOtp} valid={checkConfirmed} />
        {check && check.length === 4 ? null : (
          <p>Enter the 4-digit confirmation code that was included in your FreeSewing invite.</p>
        )}
      </>
    )

  // Show consent content
  if (check && checkConfirmed)
    return (
      <>
        <h1>One more thing</h1>
        <Consent signUp={id} check={check} />
      </>
    )

  // Show loader
  return (
    <>
      <h1>One moment please</h1>
      <Spinner className="w-8 h-8 m-auto animate-spin" />
    </>
  )
}

export async function confirmCheck(backend, id, check, setResult) {
  let result
  try {
    result = await backend.getConfirmation({ id, check })
  } catch (err) {
    console.log(err)
    return false
  }

  if (result[0] === 200 && result[1]?.result === 'success') return setResult(true)
  setResult(false)
}

export const EmailHelp = ({ type }) => {
  if (type === 'signin')
    return (
      <>
        <h2>Success! So now what?</h2>
        <p className="text-inherit text-lg">
          You will receive an email from us that includes a <b>confirmation link</b> and a{' '}
          <b>login code</b>.
        </p>
        <ul className="text-inherit text-lg">
          <li className="flex flex-row items-center gap-2">
            <b>
              <NumberCircle nr="1" />
            </b>
            <span>Click the confirmation link</span>
          </li>
          <li className="flex flex-row items-center gap-2">
            <b>
              <NumberCircle nr="2" />
            </b>
            <span>Enter the login code</span>
          </li>
        </ul>
        <p className="text-inherit text-lg">
          There is no step 3
          <br />
          <span className="opacity-50 text-sm">(unless you have MFA enabled)</span>
        </p>
        <MiniTip>
          The email will be sent from <b>no-reply@{domains.email.notifications}</b>
        </MiniTip>
      </>
    )
  if (type === 'signup')
    return (
      <>
        <h2>Success! So what happens next?</h2>
        <p className="text-inherit text-lg">
          You will receive an email from us that includes an <b>invite link</b> and a{' '}
          <b>login code</b>.
        </p>
        <ul className="text-inherit text-lg">
          <li className="flex flex-row items-center gap-2">
            <b>
              <NumberCircle nr="1" />
            </b>
            <span>Click the invite link</span>
          </li>
          <li className="flex flex-row items-center gap-2">
            <b>
              <NumberCircle nr="2" />
            </b>
            <span>Enter the login code</span>
          </li>
        </ul>
        <p className="text-inherit text-lg">Complete these two steps to create your account.</p>
        <MiniTip>
          The email will be sent from <b>no-reply@{domains.email.notifications}</b>
        </MiniTip>
      </>
    )
}
