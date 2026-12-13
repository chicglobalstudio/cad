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
import { TimeToHangout } from '@freesewing/react/components/Time'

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
      <div className="flex flex-col gap-4">
        <p>
          The FreeSewing hangout is an online hangout/call by and for the FreeSewing community.
          Everyone is ready to join. The hangout happens bi-weekly (once ever two weeks) on Saturdays 18:00CET.
        </p>
        <Popout type="tip" title="When is the next hangout?">
          The next one is: <b><TimeToHangout /></b>
        </Popout>
        <div className="prose">
          <h2>Join with your FreeSewing account</h2>
          <RoleBlock role="user">
            <button
              className="btn btn-primary btn-lg w-full my-8"
              onClick={() => getJitsiToken(false, backend, setToken, setError)}
            >
              Join as {account.username}
            </button>
          </RoleBlock>
        </div>
        <div className="prose">
          <h2>Join as guest</h2>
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
