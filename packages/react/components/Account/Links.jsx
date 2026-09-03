// Config
import { imageStaticUrl, capitalize } from '@freesewing/utils'
import { control as controlConfig } from '@freesewing/config'
// Hooks
import React, { useState, useEffect } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Link as DefaultLink } from '@freesewing/react/components/Link'
import { ControlScore } from '@freesewing/react/components/Control'
import {
  MeasurementsSetIcon,
  SignoutIcon,
  UserIcon,
  UnitsIcon,
  ShowcaseIcon,
  ChatIcon,
  EmailIcon,
  KeyIcon,
  BookmarkIcon,
  CompareIcon,
  PrivacyIcon,
  ControlIcon,
  LockIcon,
  NewsletterIcon,
  ShieldIcon,
  FingerprintIcon,
  CodebergIcon,
  MastodonIcon,
  LinkIcon,
  TrashIcon,
  CloseIcon,
  ReloadIcon,
  NoIcon,
  PatternIcon,
  BoolYesIcon,
  BoolNoIcon,
  OkIcon,
  WrenchIcon,
  UploadIcon,
  DownloadIcon,
} from '@freesewing/react/components/Icon'

const itemIcons = {
  bookmarks: <BookmarkIcon />,
  sets: <MeasurementsSetIcon />,
  patterns: <PatternIcon />,
  apikeys: <KeyIcon />,
  username: <UserIcon />,
  email: <EmailIcon />,
  bio: <ChatIcon />,
  img: <ShowcaseIcon />,
  language: <ShowcaseIcon />,
  units: <UnitsIcon />,
  compare: <CompareIcon />,
  consent: <PrivacyIcon />,
  control: <ControlIcon />,
  mfa: <ShieldIcon />,
  newsletter: <NewsletterIcon />,
  password: <LockIcon />,
  codeberg: <CodebergIcon />,
  mastodon: <MastodonIcon />,
  website: <LinkIcon />,
}

const btnClasses = 'btn capitalize flex flex-row justify-between'

const titles = {
  apikeys: 'API Keys',
  bookmarks: 'Bookmarks',
  sets: 'Measurements Sets',
  patterns: 'Patterns',
  img: 'Avatar',
  email: 'E-mail Address',
  newsletter: 'Newsletter Subscription',
  compare: 'Measurements Comparison',
  consent: 'Consent & Privacy',
  control: 'User Experience',
  codeberg: 'Codeberg',
  mfa: 'Multi-Factor Authentication',
}

const YesNo = ({ check }) => (check ? <BoolYesIcon /> : <BoolNoIcon />)

/**
 * A component to manage the user's [platform] handle in their account data
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @returns {JSX.Element}
 */
export const Links = ({ Link = false }) => {
  // Use custom Link component if available
  if (!Link) Link = DefaultLink

  // Hooks
  const { account, signOut, control } = useAccount()
  const backend = useBackend()

  // State
  const [bookmarks, setBookmarks] = useState([])
  const [sets, setSets] = useState([])
  const [patterns, setPatterns] = useState([])
  const [apikeys, setApikeys] = useState([])

  // Effects
  useEffect(() => {
    const getUserData = async () => {
      const [status, body] = await backend.getUserData(account.uuid)
      if (status === 200 && body.result === 'success') {
        setApikeys(body.data.apikeys)
        setBookmarks(body.data.bookmarks)
        setPatterns(body.data.patterns)
        setSets(body.data.sets)
      }
    }
    getUserData()
  }, [account.uuid])

  if (!account.username) return null

  const itemPreviews = {
    apikeys: apikeys?.length || 0,
    bookmarks: bookmarks?.length || 0,
    sets: sets?.length || 0,
    patterns: patterns?.length || 0,
    username: account.username,
    email: account.email,
    bio: account.bio ? <span>{account.bio.slice(0, 15)}&hellip;</span> : '',
    img: (
      <img
        src={imageStaticUrl({ type: 'user', id: account.uuid })}
        className="w-6 h-6 aspect-square rounded-full shadow"
      />
    ),
    units: account.imperial ? 'Imperial' : 'Metric',
    newsletter: <YesNo check={account.newsletter} />,
    compare: <YesNo check={account.compare} />,
    consent: <YesNo check={account.consent} />,
    control: <ControlScore control={account.control} />,
    codeberg: account.data.codebergUsername || account.data.codebergEmail || <NoIcon />,
    password: account.passwordType === 'v3' ? <BoolYesIcon /> : <NoIcon />,
    mfa: <YesNo check={account.mfaEnabled} />,
  }
  for (const social of Object.keys(controlConfig.account.fields.identities).filter(
    (i) => i !== 'codeberg'
  ))
    itemPreviews[social] = account.data[social] || (
      <NoIcon className="text-base-content w-6 h-6" stroke={2} />
    )

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-8">
        <div>
          <h4 className="my-2">Your Data</h4>
          {Object.keys(controlConfig.account.fields.data).map((item) =>
            controlConfig.flat[item] > control ? null : (
              <ItemLink
                key={item}
                title={titles[item]}
                href={`/account/data/${item}/`}
                icon={itemIcons[item]}
                preview={itemPreviews[item]}
                Link={Link}
              />
            )
          )}
        </div>

        {control > 1 && (
          <div>
            <h4 className="my-2">About You</h4>
            {Object.keys(controlConfig.account.fields.info).map((item) =>
              controlConfig.flat[item] > control ? null : (
                <ItemLink
                  key={item}
                  title={titles[item] || capitalize(item)}
                  href={`/account/about/${item === 'img' ? 'avatar' : item}/`}
                  icon={itemIcons[item]}
                  preview={itemPreviews[item]}
                  Link={Link}
                />
              )
            )}
            <ItemLink
              title="Role"
              href="#"
              icon={<OkIcon stroke={3} />}
              preview={account.role}
              Link={Link}
              itemClasses="opacity-60 max-w-md"
            />
            <ItemLink
              title="UUID"
              href="#"
              icon={<FingerprintIcon />}
              preview={account.uuid}
              Link={Link}
              itemClasses="opacity-60 max-w-md"
            />
          </div>
        )}

        <div>
          <h4 className="my-2">Preferences</h4>
          {Object.keys(controlConfig.account.fields.settings).map((item) =>
            controlConfig.flat[item] > control ? null : (
              <ItemLink
                key={item}
                title={titles[item] || capitalize(item)}
                href={`/account/preferences/${item}/`}
                icon={itemIcons[item]}
                preview={itemPreviews[item]}
                Link={Link}
              />
            )
          )}
        </div>

        {control > 2 && (
          <div>
            <h4 className="my-2">Linked Identities</h4>
            {Object.keys(controlConfig.account.fields.identities).map((item) =>
              controlConfig.flat[item] > control ? null : (
                <ItemLink
                  key={item}
                  title={titles[item] || capitalize(item)}
                  href={`/account/social/${item}/`}
                  icon={itemIcons[item]}
                  preview={itemPreviews[item]}
                  Link={Link}
                />
              )
            )}
          </div>
        )}

        {control > 1 && (
          <div>
            <h4 className="my-2">Security</h4>
            {Object.keys(controlConfig.account.fields.security).map((item) =>
              controlConfig.flat[item] > control ? null : (
                <ItemLink
                  key={item}
                  title={titles[item] || capitalize(item)}
                  href={`/account/security/${item}/`}
                  icon={itemIcons[item]}
                  preview={itemPreviews[item]}
                  Link={Link}
                />
              )
            )}
          </div>
        )}

        {control > 1 && (
          <div>
            <h4 className="my-2">Actions</h4>
            {control > 2 && (
              <ItemLink
                title=""
                href="/account/actions/import"
                icon={<UploadIcon />}
                preview={<span className="font-medium">Import data</span>}
                Link={Link}
              />
            )}
            {control > 2 && (
              <ItemLink
                title=""
                href="/account/actions/import"
                icon={<DownloadIcon />}
                preview={<span className="font-medium">Export your data</span>}
                Link={Link}
              />
            )}
            {control > 2 && (
              <ItemLink
                title=""
                href="/account/actions/reload"
                icon={<ReloadIcon />}
                preview={<span className="font-medium">Reload account data</span>}
                Link={Link}
              />
            )}
            {control > 3 && (
              <ItemLink
                title=""
                href="/account/actions/restrict"
                icon={<CloseIcon stroke={3} />}
                preview={<span className="font-medium">Restrict processing of your data</span>}
                Link={Link}
                itemClasses="btn btn-warning btn-outline"
              />
            )}
            <ItemLink
              title=""
              href="/account/actions/remove"
              icon={<TrashIcon />}
              preview={<span className="font-medium">Remove your account</span>}
              Link={Link}
              itemClasses="btn btn-error btn-outline"
            />
          </div>
        )}
      </div>

      <div className="flex flex-row flex-wrap gap-2 md:gap-4 justify-end w-full">
        {account.role === 'admin' && (
          <Link className={`btn btn-accent flex flex-row gap-4`} href="/admin">
            <WrenchIcon className="w-6 h-6 text-accent-content" />
            <span className="text-accent-content">Administration</span>
          </Link>
        )}
        {control > 1 && (
          <Link className={`btn btn-secondary flex flex-row gap-4`} href="/profile">
            <UserIcon className="w-6 h-6 text-accent-content" />
            <span className="text-accent-content">Your Profile</span>
          </Link>
        )}
        <button className={`btn btn-neutral flex flex-row gap-4`} onClick={() => signOut()}>
          <SignoutIcon />
          Sign Out
        </button>
      </div>
    </div>
  )
}

const ItemLink = ({ title, href, icon, preview, Link, itemClasses = 'btn btn-ghost' }) => (
  <Link
    title={title}
    href={href}
    className={`
      flex flex-row items-center gap-2 justify-between p-2 px-4 rounded mb-1
      ${itemClasses}
    `}
  >
    <div className="flex flex-row items-center gap-2 font-medium">
      {icon} {title}
    </div>
    <div>{preview}</div>
  </Link>
)
