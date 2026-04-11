/**
 * Shim for @freesewing/react/components/Account
 * Re-exports real Account components and adds stubs for removed social platform components
 * that are still referenced in legacy docs MDX files.
 */
export * from '../../../../packages/react/components/Account/index.mjs'

// Stub components for social platform accounts that were removed from the package
const SocialStub = () => null
export const Github = SocialStub
export const Instagram = SocialStub
export const Reddit = SocialStub
export const Tiktok = SocialStub
export const Twitch = SocialStub
