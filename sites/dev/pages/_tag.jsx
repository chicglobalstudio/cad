// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { BookmarkIcon } from '@freesewing/react/components/Icon'
import { tags } from 'prebuild/tags.mjs'
import { Link } from 'components/Link'

export default function TagsPage() {
  const { tag } = useParams()
  return (
    <PageWrapper title={`Tag: ${tag}`} Icon={BookmarkIcon}>
      <TaggedPages tag={tag} />
    </PageWrapper>
  )
}

const TaggedPages = ({ tag }) => (
  <ul className="list list-disc list-inside prose ml-2">
    {Object.entries(tags[tag]).map(([path, title]) => (
      <li key={path}>
        <Link href={path} title={title}>
          <b>{title}</b>
          <br />
          <span className="text-sm pl-4 text-base-content">{path}</span>
        </Link>
      </li>
    ))}
  </ul>
)
