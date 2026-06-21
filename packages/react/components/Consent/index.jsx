// Dependencies
import { navigate } from '@freesewing/utils'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import React, { useState, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Link as WebLink } from '@freesewing/react/components/Link'
import { Popout } from '@freesewing/react/components/Popout'

/**
 * A component to manage the user's consent setting
 *
 * This used to be under account, but it's in its own group to avoid circular
 * dependencies, as the Role group also depends on this.
 *
 * @component
 * @param {object} props - All component props
 * @param {bool} [props.signUp = false] - Set to true to use this component on the initial signUp
 * @param {function} [props.Link = false] - An optional framework-specific Link component
 * @returns {JSX.Element}
 */
export const Consent = ({ signUp = false, Link = false, title = false, check = false }) => {
  if (!Link) Link = WebLink

  // Hooks
  const backend = useBackend()
  const { account, setAccount, setToken } = useAccount()
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  // State
  const [consent1, setConsent1] = useState(account?.consent > 0)
  const [consent2, setConsent2] = useState(account?.consent > 1)

  // Helper method to update the account
  const update = async () => {
    let newConsent = 0
    if (consent1) newConsent = 1
    if (consent1 && consent2) newConsent = 2
    if (newConsent > 0 && signUp) {
      setLoadingStatus([true, 'Creating your account'])
      const [status, body] = await backend.confirmSignup({ id: signUp, consent: newConsent, check })
      if (status === 200) {
        setLoadingStatus([true, 'Account created', true, true])
        if (body?.token) setToken(body.token)
        if (body?.account) setAccount(body.account)
        navigate('/welcome')
      } else setLoadingStatus([true, 'An error occured, please report this', true, true])
    } else if (newConsent !== account.consent) {
      setLoadingStatus([true, 'Updating your account'])
      const [status, body] = await backend.updateAccount({ consent: newConsent })
      if (status === 200) {
        setLoadingStatus([true, 'Account updated', true, true])
        setAccount(body.account)
      } else setLoadingStatus([true, 'An error occured, please report this', true, true])
    }
  }

  // Helper method to remove the account
  const removeAccount = async () => {
    setLoadingStatus([true, 'One moment please'])
    const [status] = await backend.removeAccount()
    if (status === 200) {
      setLoadingStatus([true, 'All done,  farewell', true, true])
      setToken(null)
      setAccount({ username: false })
    } else setLoadingStatus([true, 'Something went wrong. Please report this.', true, true])
  }

  return (
    <div className="w-full mdx">
      {title ? <h2 className="text-4xl">Privacy Matters</h2> : null}
      {text.intro}
      <h5 className="mt-8">Do you give your consent to process your account data?</h5>
      {text.account}
      {consent1 ? (
        <Checkbox value={consent1} setter={setConsent1} label="Yes, I do" />
      ) : (
        <button
          className="btn btn-primary btn-lg w-full mt-4"
          onClick={() => setConsent1(!consent1)}
        >
          Click here to give your consent
        </button>
      )}
      {consent1 ? (
        <>
          <h5 className="mt-8">Do you give your consent to share your anonymized measurements</h5>
          <Checkbox
            value={consent2}
            setter={setConsent2}
            label="Share anonymized measurements as open data"
          />
          {!consent2 ? <Popout note>{text.opendata}</Popout> : null}
        </>
      ) : null}
      {!consent1 && <Popout warning>This consent is required for a FreeSewing account.</Popout>}
      {consent1 ? (
        <button className="btn btn-primary w-full mt-4" onClick={update}>
          {signUp ? 'Create Account' : 'Save'}
        </button>
      ) : signUp ? null : (
        <button className="btn mt-4 capitalize w-full btn-error" onClick={removeAccount}>
          Remove your account
        </button>
      )}
      <p className="text-center opacity-50 mt-12">
        <Link href="/docs/about/privacy" className="hover:text-secondary underline">
          FreeSewing Privacy Notice
        </Link>
      </p>
    </div>
  )
}

const Checkbox = ({ value, setter, label, children = null }) => (
  <div
    className={`form-control p-4 hover:cursor-pointer rounded border-l-8 my-2
    ${value ? 'border-success bg-success/30' : 'border-error bg-error/30'}
    bg-opacity-10 shadow`}
    onClick={() => setter(value ? false : true)}
  >
    <div className="form-control flex flex-row items-center gap-2">
      <input
        type="checkbox"
        className="checkbox"
        checked={value ? 'checked' : ''}
        onChange={() => setter(value ? false : true)}
      />
      <span className="label-text">{label}</span>
    </div>
    {children}
  </div>
)

const text = {
  intro: (
    <>
      <p>
        FreeSewing respects your privacy and your rights. We adhere to the toughest privacy and
        security law in the world: the{' '}
        <a href="https://en.wikipedia.org/wiki/General_Data_Protection_Regulation">
          General Data Protection Regulation
        </a>{' '}
        (GDPR) of the European Union (EU).
      </p>
      <p>
        Under the GDPR, processing of your personal data requires granular consent — in other words,{' '}
        <b>we need your permission for the various ways we handle your data</b>.
      </p>
    </>
  ),
  account: (
    <div className="border-l-4 ml-1 pl-4 my-2 opacity-80">
      <h6>What is account data?</h6>
      <p>
        Your <b>email address</b>, <b>username</b>, and <b>password</b>, and any <b>measurements</b>{' '}
        you add to your account.
      </p>
      <h6>Why do we need it?</h6>
      <p>
        To <b>authenticate</b> you, <b>contact</b> you when needed, and generate <b>bespoke</b>{' '}
        sewing patterns.
      </p>
      <h6>How long do we keep it?</h6>
      <p>
        <b>12 months</b> after the last time your connected to our backend, or until you{' '}
        <b>remove</b> your account or <b>revoke</b> this consent.
      </p>
      <h6>Do we share it with others?</h6>
      <p>
        <b>No</b>, never.
      </p>
      <p className="text-sm italic">
        Note: Freesewing publishes anonymized measurements as open data for scientific research. You
        have the right to object to this.
      </p>
    </div>
  ),
  opendata: `This data is used to study and understand the human form in all its shapes,
    so we can get better sewing patterns, and better fitting garments.
    Even though this data is anonymized, you have the right to object to this.`,
}
