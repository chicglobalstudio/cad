// Dependencies
import { userAvatarUrl } from '@freesewing/utils'
// Hooks
import React, { useState, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
import { ModalContext } from '@freesewing/react/context/Modal'
// Components
import { Spinner } from '@freesewing/react/components/Spinner'
import { Link as WebLink } from '@freesewing/react/components/Link'
import { SearchIcon } from '@freesewing/react/components/Icon'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { AccountStatus, UserRole } from '@freesewing/react/components/Account'

/**
 * A component to manage FreeSewing newsletter subscribers (requires admin role)
 *
 * @component
 * @returns {JSX.Element}
 */
export const SubscriberAdministration = () => {
  const [subscribers, setSubscribers] = useState()
  const [q, setQ] = useState()
  const [hits, setHits] = useState([])
  const backend = useBackend()
  const { setLoadingStatus } = useContext(LoadingStatusContext)

  const loadSubscribers = async () => {
    setLoadingStatus([true, 'Loading subscribers. This will take a while...'])
    const [status, body] = await backend.adminLoadSubscribers()
    if (status === 200 && body.subscribers) {
      setSubscribers(body.subscribers)
      setLoadingStatus([true, `Subscribers loaded`, true, true])
    } else setLoadingStatus([true, 'An error occured', true, false])
  }

  const search = async () => {
    if (!subscribers) await loadSubscribers()
    setHits(
      subscribers.filter(
        (sub) =>
          sub.email.toLowerCase().includes(q.toLowerCase()) || sub.uuid.includes(q.toLowerCase)
      )
    )
  }

  const unsubscribe = async (uuid) => {
    await backend.newsletterUnsubscribe(uuid)
    await loadSubscribers()
    await search()
  }

  return (
    <>
      {subscribers ? (
        <div className="prose">
          <h5>Search subscribers</h5>
          <div className="flex flex-row gap-2 items-center">
            <input
              autoFocus
              value={q}
              onChange={(evt) => setQ(evt.target.value)}
              className="input w-full input-bordered flex flex-row"
              type="text"
              placeholder="Username, ID, or E-mail address"
            />
            <button onClick={search} className="btn btn-primary">
              <SearchIcon />
            </button>
          </div>
          <table className="table my-4">
            <thead>
              <tr>
                <th className="text-right">Email</th>
                <th className="">UUID</th>
                <th>Unsubscribe</th>
              </tr>
            </thead>
            <tbody>
              {hits.map((hit, i) => (
                <tr key={i}>
                  <td className="text-right">
                    <b>{hit.email}</b>
                  </td>
                  <td className="w-12">{hit.uuid}</td>
                  <td className="w-full">
                    <button
                      className="btn btn-primary btn-outline btn-sm"
                      onClick={() => unsubscribe(hit.uuid)}
                    >
                      Unsubscribe
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <button className="btn btn-primary btn-lg" onClick={loadSubscribers}>
          Load Subscribers
        </button>
      )}
    </>
  )
}

/**
 * A component to manage FreeSewing users (requires the admin role)
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @returns {JSX.Element}
 */
export const UserAdministration = ({ Link = false }) => {
  const backend = useBackend()

  const [q, setQ] = useState('')
  const [results, setResults] = useState()
  const [loading, setLoading] = useState(false)

  const search = async () => {
    /*
     * Search backend
     */
    setLoading(true)
    const [status, body] = await backend.adminSearchUsers(q)
    if (status === 200 && body.result === 'success' && body.users) {
      setResults(body.users)
    }
    setLoading(false)
  }

  return (
    <>
      <div className="flex flex-row gap-8 items-start w-full">
        <div className="grow">
          <h5>Search users</h5>
          <div className="flex flex-row gap-2 items-center">
            <input
              autoFocus
              value={q}
              onChange={(evt) => setQ(evt.target.value)}
              className="input w-full input-bordered flex flex-row"
              type="text"
              placeholder="Username, ID, or E-mail address"
            />
            <button onClick={search} className="btn btn-primary" disabled={q.length < 3}>
              <SearchIcon />
            </button>
          </div>
          {loading ? <Spinner /> : <Hits {...{ backend, results, Link }} />}
        </div>
      </div>
    </>
  )
}

const Hits = ({ results, Link = false }) => {
  if (!results) return null
  if (!Link) Link = WebLink
  const types = {
    ehash: 'Current Email Address',
    ihash: 'Initial Email Address',
    username: 'Username',
    uuid: 'UUID',
    id: 'Numeric ID',
  }

  return Object.entries(types).map(([type, label]) =>
    results[type] && results[type].length > 0 ? (
      <div key={type}>
        <h2>Results based on {label}</h2>
        {results[type].map((user) => (
          <User user={user} key={user.id} Link={Link} />
        ))}
      </div>
    ) : null
  )
}

const User = ({ user, Link }) => {
  const { setModal } = useContext(ModalContext)
  const { setLoadingStatus } = useContext(LoadingStatusContext)
  const backend = useBackend()

  /*
   * We had a bug with the signUp flow where consent was
   * not set. Users cannot get out of this, so this allows
   * admins to grant consent on their behalf.
   */
  const setConsent = async () => {
    setLoadingStatus([true, 'Contacting backend'])
    const [status, body] = await backend.adminUpdateUser({ id: user.id, data: { consent: 2 } })
    if (status === 200 && body.result === 'success') {
      setLoadingStatus([true, 'Consent updated', true, true])
    } else setLoadingStatus([true, 'An error occured', true, false])
  }

  /*
   * Unfreeze accounts for those users who froze themselves
   */
  const unfreezeAccount = async () => {
    setLoadingStatus([true, 'Contacting backend'])
    const [status, body] = await backend.adminUpdateUser({ id: user.id, data: { status: 1 } })
    if (status === 200 && body.result === 'success') {
      setLoadingStatus([true, 'Status updated', true, true])
    } else setLoadingStatus([true, 'An error occured', true, false])
  }

  /*
   * Disable MFA for users who locked themselves out
   */
  const disableMfa = async () => {
    setLoadingStatus([true, 'Contacting backend'])
    const [status, body] = await backend.adminUpdateUser({
      id: user.id,
      data: { mfaEnabled: false },
    })
    if (status === 200 && body.result === 'success') {
      setLoadingStatus([true, 'MFA disabled', true, true])
    } else setLoadingStatus([true, 'An error occured', true, false])
  }

  /*
   * Make user an author
   */
  const changeAuthorStatus = async (author = false) => {
    setLoadingStatus([true, 'Contacting backend'])
    const [status, body] = await backend.adminUpdateUser({
      id: user.uuid,
      data: { author },
    })
    if (status === 200 && body.result === 'success') {
      setLoadingStatus([true, `Author status ${author ? 'enabled' : 'disabled'}`, true, true])
    } else setLoadingStatus([true, 'An error occured', true, false])
  }

  return (
    <div className="flex flex-row w-full gap-4 my-2">
      <button
        className="w-24 h-24 bg-base-100 rounded-lg shadow shrink-0"
        onClick={() =>
          setModal(
            <ModalWrapper>
              <img src={userAvatarUrl({ ihash: user.ihash, variant: 'public' })} />
            </ModalWrapper>
          )
        }
        style={{
          backgroundImage: `url(${userAvatarUrl({ ihash: user.ihash, variant: 'sq500' })})`,
          backgroundSize: 'cover',
          backgroundColor: '#ccc',
        }}
      ></button>
      <div className="w-full flex flex-col gap-1">
        <div className="w-full flex flex-row flex-wrap gap-1">
          <Link href={`/users/?id=${user.id}`}>{user.username}</Link>
          <KeyVal k="id" val={user.id} />
        </div>
        <div className="w-full flex flex-row flex-wrap gap-1">
          <UserRole role={user.role} />
          <AccountStatus status={user.status} />
        </div>
        <div className="w-full flex flex-row flex-wrap gap-1">
          <button
            className="btn btn-primary btn-sm btn-outline"
            onClick={() =>
              setModal(
                <ModalWrapper keepOpenOnClick>
                  <div className="prose">
                    <h2>{user.username}</h2>
                    <p>{user.uuid}</p>
                    <h3>Actions</h3>
                    <div className="flex flex-row flex-wrap items-center gap-2">
                      <ImpersonateButton userId={user.uuid} />

                      {user.author ? (
                        <button
                          className="btn btn-warning"
                          onClick={() => changeAuthorStatus(false)}
                        >
                          Unmake Author
                        </button>
                      ) : (
                        <button
                          className="btn btn-success"
                          onClick={() => changeAuthorStatus(true)}
                        >
                          Make Author
                        </button>
                      )}

                      {user.mfaEnabled ? (
                        <button className="btn btn-warning" onClick={disableMfa}>
                          Disable MFA
                        </button>
                      ) : null}

                      {user.consent < 1 ? (
                        <button className="btn btn-warning" onClick={setConsent}>
                          Grant Consent
                        </button>
                      ) : null}

                      {user.status === -1 ? (
                        <button className="btn btn-warning" onClick={unfreezeAccount}>
                          Unfreeze Account
                        </button>
                      ) : null}
                    </div>
                    <h3>Data</h3>
                    <pre>{JSON.stringify(user, null, 2)}</pre>
                  </div>
                </ModalWrapper>
              )
            }
          >
            Details
          </button>
        </div>
      </div>
    </div>
  )
}

const ImpersonateButton = ({ userId }) => {
  const backend = useBackend()
  const { setLoadingStatus } = useContext(LoadingStatusContext)
  const { impersonate } = useAccount()

  if (!userId) return null

  const impersonateUser = async () => {
    setLoadingStatus([true, 'Contacting backend'])
    const [status, body] = await backend.adminImpersonateUser(userId)
    if (status === 200 && body.result === 'success') {
      impersonate(body)
      setLoadingStatus([true, 'Now impersonating', true, true])
    } else setLoadingStatus([true, 'An error occured', true, false])
  }

  return (
    <button className="btn btn-primary" onClick={impersonateUser}>
      Impersonate
    </button>
  )
}
