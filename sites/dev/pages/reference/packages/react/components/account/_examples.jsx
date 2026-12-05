import React from 'react'
import {
  AccountStatus,
  Apikeys as ApikeysExample,
  Avatar as AvatarExample,
  Bio as BioExample,
  BookmarkButton,
  Bookmarks as BookmarksExample,
  Compare as CompareExample,
  Control as ControlExample,
  Email as EmailExample,
  EmailChangeConfirmation as EmailChangeConfirmationExample,
  Export as ExportExample,
  ImportSet as ImportSetExample,
  Links as LinksExample,
  Mastodon as MastodonExample,
  Mfa as MfaExample,
  MsetCard,
  NewSet as NewSetExample,
  Newsletter as NewsletterExample,
  Password as PasswordExample,
  Pattern,
  PatternCard,
  Patterns as PatternsExample,
  Reload as ReloadExample,
  Restrict as RestrictExample,
  Set,
  Sets as SetsExample,
  Units as UnitsExample,
  UserId as UserIdExample,
  Username as UsernameExample,
  UserRole as UserRoleExample,
  Website as WebsiteExample,
} from '@freesewing/react/components/Account'

const AccountStatusExample = () => (
  <table>
    <thead>
      <tr>
        <th>Status</th>
        <th>Preview</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>-2</td>
        <td>
          <AccountStatus status={-2} />
        </td>
      </tr>
      <tr>
        <td>-1</td>
        <td>
          <AccountStatus status={-1} />
        </td>
      </tr>
      <tr>
        <td>0</td>
        <td>
          <AccountStatus status={0} />
        </td>
      </tr>
      <tr>
        <td>1</td>
        <td>
          <AccountStatus status={1} />
        </td>
      </tr>
    </tbody>
  </table>
)

const BookmarkButtonExample = () => (
  <BookmarkButton
    slug="https://freesewing.dev/reference/packages/react/components/account/#bookmarkbutton"
    title="BookmarkButton Example"
    type="custom"
  />
)

const MsetCardExample = () => <MsetCard set={{ name: 'Example Set' }} />

const PatternExample = () => <Pattern id={1} />
const PatternCardExample = () => <PatternCard pattern={{ name: 'Example pattern' }} size="sm" />
const SetExample = () => <Set id={1} />

export {
  AccountStatusExample,
  ApikeysExample,
  AvatarExample,
  BioExample,
  BookmarkButtonExample,
  BookmarksExample,
  CompareExample,
  ControlExample,
  EmailExample,
  EmailChangeConfirmationExample,
  ExportExample,
  ImportSetExample,
  LinksExample,
  MastodonExample,
  MfaExample,
  MsetCardExample,
  NewSetExample,
  NewsletterExample,
  PasswordExample,
  PatternExample,
  PatternCardExample,
  PatternsExample,
  ReloadExample,
  RestrictExample,
  SetExample,
  SetsExample,
  UnitsExample,
  UserIdExample,
  UsernameExample,
  UserRoleExample,
  WebsiteExample,
}
