import {
  ChatIcon as CommentIcon,
  ErrorIcon,
  WrenchIcon as FixmeIcon,
  LinkIcon,
  FlagIcon as NoteIcon,
  BookmarkIcon as RelatedIcon,
  TipIcon,
  WarningIcon,
} from '@freesewing/react/components/Icon'

/*
 * Resist the urge to DRY this up by contructing classNames dynamically
 * as doing so will cause them to be dropped from the production bundle
 *
 * This is also why we leverage style with CSS vars rather than classNames
 */
const css = {
  base: {
    borderColor: 'var(--color-base-300)',
    backgroundColor: 'var(--color-base-200)',
    color: 'var(--text-base-content)',
  },
  comment: {
    borderColor: 'var(--color-success)',
    backgroundColor: 'color-mix(in srgb, var(--color-success) 5%, transparent)',
    color: 'var(--text-success-content)',
  },
  error: {
    borderColor: 'var(--color-error)',
    backgroundColor: 'color-mix(in srgb, var(--color-error) 10%, transparent)',
    color: 'var(--text-error-content)',
  },
  fixme: {
    borderColor: 'var(--color-warning)',
    backgroundColor: 'color-mix(in srgb, var(--color-warning) 5%, transparent)',
    color: 'var(--text-warning-content)',
  },
  info: {
    borderColor: 'var(--color-info)',
    backgroundColor: 'color-mix(in srgb, var(--color-info) 5%, transparent)',
    color: 'var(--text-info-content)',
  },
  link: {
    borderColor: 'var(--color-secondary)',
    backgroundColor: 'color-mix(in srgb, var(--color-secondary) 5%, transparent)',
    color: 'var(--text-secondary-content)',
  },
  note: {
    borderColor: 'var(--color-info)',
    backgroundColor: 'color-mix(in srgb, var(--color-info) 5%, transparent)',
    color: 'var(--text-info-content)',
  },
  related: {
    borderColor: 'var(--color-secondary)',
    backgroundColor: 'color-mix(in srgb, var(--color-secondary) 5%, transparent)',
    color: 'var(--text-secondary-content)',
  },
  tip: {
    borderColor: 'var(--color-primary)',
    backgroundColor: 'color-mix(in srgb, var(--color-primary) 5%, transparent)',
    color: 'var(--text-primary-content)',
  },
  warning: {
    borderColor: 'var(--color-warning)',
    backgroundColor: 'color-mix(in srgb, var(--color-warning) 10%, transparent)',
    color: 'var(--text-warning-content)',
  },
}

const icons = {
  base: null,
  comment: <CommentIcon className="text-success w-6 h-6" />,
  error: <ErrorIcon className="text-error w-6 h-6" />,
  fixme: <FixmeIcon className="text-warning w-6 h-6" />,
  info: <CommentIcon className="text-info w-6 h-6" />,
  link: <LinkIcon className="text-secondary 2-6 h-6" />,
  note: <NoteIcon className="text-info w-6 h-6" />,
  related: <RelatedIcon className="text-secondary w-6 h-6" />,
  tip: <TipIcon className="text-primary w-6 h-6" />,
  warning: <WarningIcon className="text-error w-6 h-6" />,
}

/**
 * This popout component is a way to make some content stand out
 *
 * @component
 * @param {object} props - All React props
 * @param {JSX.Element} props.children - The component children, will be rendered if props.js is not set
 * @param {boolean} [props.dense = false] - Set this to true to reduce vertical padding
 * @param {string} [props.type = note] - One of the available types: comment, error, fixme, link, note, related, tip, warning
 * @param {string} [props.title = false] - Set this to use a custom title
 * @returns {JSX.Element}
 */
export const Popout = ({ type, title, dense = false, children }) => (
  <PopoutWrapper styles={css[type]} dense={dense}>
    <PopoutTitle icon={icons[type]}>{title ? title : type ? type.toUpperCase() : null}</PopoutTitle>
    <PopoutContent>{children}</PopoutContent>
  </PopoutWrapper>
)

const PopoutWrapper = ({ children, dense, styles = css.base }) => (
  <div className={`relative ${dense ? 'my-2' : 'my-8'} -ml-4 -mr-4 sm:ml-0 sm:mr-0`}>
    <div
      className={`border-8 border-y-0 border-r-0 ${dense ? 'px-4 py-2' : 'p-4'} shadow text-base border-solid rounded`}
      style={styles}
    >
      {children}
    </div>
  </div>
)

const PopoutTitle = ({ children, icon = null }) => (
  <div className="font-bold flex flex-row gap-1 items-end justify-between">
    <div className="font-bold pr-2 text-lg">{children}</div>
    {icon}
  </div>
)
const PopoutContent = ({ children }) => <div className="py-1 first:mt-0 prose">{children}</div>
