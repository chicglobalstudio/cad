// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import { useContext, useEffect, useState } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { BoolNoIcon, BoolYesIcon, ChatIcon } from '@freesewing/react/components/Icon'
import { PageWrapper } from 'components/Layout'
import { Popout } from '@freesewing/react/components/Popout'
import { Link } from 'components/Link'
import { RoleBlock } from '@freesewing/react/components/Role'

// Re-use this
const p = (
  <p>
    This paragraph is here to show the vertical spacing between headings and paragraphs. In
    addition, let&apos;s <Link href="#">make it a bit longer</Link> so we can see the line height as
    the text wraps.
  </p>
)

const HangoutPage = () => {
  const { account } = useAccount()
  const [token, setToken] = useState('')
  const [error, setError] = useState('')
  const backend = useBackend()
  const { setLoadingStatus, loading, LoadingProgress } = useContext(LoadingStatusContext)

  useEffect(() => {
    if (token) window.location.href = `https://meet.freesewing.eu/hangout?jwt=${token}`
  }, [token])

  return (
    <PageWrapper title="Join the FreeSewing hangout" Icon={ChatIcon}>
      {token ? <pre>{token}</pre> : null}
      <div className="grid grid-cols-2 gap-4 align-end">
        <div>
          <RoleBlock role="user">
            <button
              className="btn btn-primary btn-lg w-full my-8"
              onClick={() => getJitsiToken(false, backend, setToken, setError)}
            >
              Join as {account.username}
            </button>
          </RoleBlock>
        </div>
        <div>
          <button
            className="btn btn-primary btn-lg btn-outline w-full my-8"
            onClick={() => getJitsiToken(true, backend, setToken, setError)}
          >
            Join as guest
          </button>
        </div>
      </div>
      <Popout type="tip" title="Who can join?">
        <p>
          Anyone can join the FreeSewing hangout. Users who are signed in can join with their
          FreeSewing user account, but we also allow guest access.
        </p>
      </Popout>
    </PageWrapper>
  )
}

export default HangoutPage

async function getJitsiToken(guest = false, backend, setToken, setError) {
  let result, status, data
  try {
    result = await backend.mintJitsiToken(guest)
    ;[status, data] = result
  } catch (err) {
    console.log(err)
  }

  if (status === 200 && data?.token) return setToken(data.token)
  if (status !== 200) return setError(true)
}
