import React, { useEffect, useState } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { WarningIcon, FingerprintIcon, BoolYesIcon } from '@freesewing/react/components/Icon'
import { Popout } from '@freesewing/react/components/Popout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { MiniTip } from '@freesewing/react/components/Mini'
import { linkClasses, getSearchParam } from '@freesewing/utils'
import { Link } from 'react-router'

export default function OidcFlowPage() {
  const [uid, setUid] = useState(undefined)
  const { token } = useAccount()

  useEffect(() => {
    const interaction = getSearchParam('uid')
    setUid(interaction || false)
  }, [])

  if (uid === false) return <InvalidUrlWarning />
  if (uid === undefined) return <OneMomentPlease />

  return (
    <div className="tw:text-base-content tw:px-4 tw:max-w-2xl tw:mx-auto tw:py-12">
      <RoleBlock role="user">
        <div className="tw:border tw:rounded-lg tw:max-w-lg">
          <h5 className="tw:flex tw:flex-row tw:items-center tw:gap-2 tw:px-4 tw:bg-primary tw:rounded-t-lg tw:text-primary-content tw:justify-between">
            <span>Sign in with FreeSewing</span>
            <FingerprintIcon />
          </h5>
          <div className="tw:w-full tw:p-4">
            <h3 className="tw:text-center">
              <a href="https://forum.freesewing.eu/">forum.freesewing.eu</a>
              <br />
              <span className="tw:font-medium tw:text-xl">
                wants to access your FreeSewing account
              </span>
            </h3>
            <table className="tw:table tw:mx-auto tw:border-0">
              <tbody>
                {['Avatar', 'Bio', 'Email Address', 'User ID'].map((item) => (
                  <tr key={item} className="tw:bg-transparent tw:border-0">
                    <td className="tw:w-10 tw:border-0 tw:bg-transparent">
                      <BoolYesIcon />
                    </td>
                    <td className="tw:border-0 tw:font-bold">Your {item}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <form
              method="POST"
              action={`https://backend.freesewing.eu/interaction/${uid}/login`}
              className="tw:mb-4"
            >
              <input type="hidden" name="token" value={token} />
              <div className="tw:grid tw:grid-cols-2 tw:gap-2 tw:mt-2">
                <a
                  href="https://forum.freesewing.eu/"
                  className="tw:daisy-btn tw:daisy-btn-primary tw:daisy-btn-outline"
                >
                  Deny
                </a>
                <button type="submit" className="tw:daisy-btn tw:daisy-btn-primary">
                  Allow
                </button>
              </div>
            </form>
            <MiniTip>
              You should only share your FreeSewing account data with sites you trust. In this case,
              as <b>forum.freesewing.eu</b> is an official FreeSewing site, there is no risk.
            </MiniTip>
          </div>
        </div>
      </RoleBlock>
    </div>
  )
}

const InvalidUrlWarning = () => (
  <div className="tw:flex tw:flex-col tw:items-center tw:text-base-content tw:px-4 tw:py-12">
    <div className="tw:w-full tw:py-4 tw:max-w-lg">
      <h2 className="tw:flex tw:flex-row tw:items-end tw:justify-between tw:gap-2 tw:flex-wrap tw:text-4xl">
        Nope
        <WarningIcon className="tw:w-10 tw:h-10 tw:text-error" />
      </h2>
      <p className="tw:mb-2">Attempting to climb aboard the OIDC flow midway is not a good idea.</p>
      <details>
        <summary className={linkClasses}>What does that mean?</summary>
        <Popout type="tip" title="Why do I get this error about OIDC flow?">
          <p className="tw:mb-2">
            Your request lacks a valid interaction ID for the OpenID Connect (OIDC) flow.
          </p>
          <p className="tw:mb-2">
            In other words, this page only works if you were sent here by our backend with the
            proper paperwork.
          </p>
          <p className="tw:mb-2">
            Try{' '}
            <Link to="/" className={linkClasses}>
              the home page
            </Link>{' '}
            if you are not certain what to do next.
          </p>
        </Popout>
      </details>
    </div>
  </div>
)

const OneMomentPlease = () => (
  <div className="tw:flex tw:flex-col tw:items-center tw:text-base-content tw:px-4 tw:py-12">
    <div className="tw:max-w-xl tw:w-full">
      <h1>One moment please</h1>
      <p>This should not take long.</p>
    </div>
  </div>
)
