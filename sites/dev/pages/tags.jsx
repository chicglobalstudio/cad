// Components
import { PageWrapper } from 'components/Layout'
import { BookmarkIcon } from '@freesewing/react/components/Icon'
import { tags } from 'prebuild/tags.mjs'
import { Link } from 'components/Link'

export default function TagsPage() {
  return (
    <PageWrapper title="Tags" Icon={BookmarkIcon}>
      <Tags tags={tags} />
    </PageWrapper>
  )
}

const Tags = ({ tags }) => {
  const taglist = Object.keys(tags).sort()

  return (
    <>
      <div className="flex flex-row flex-wrap items-center gap-1 mb-4">
        {taglist.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className="badge badge-primary badge-sm hover:badge-secondary font-bold text-primary-content"
          >
            {tag}
          </Link>
        ))}
      </div>
      <ul className="list list-inside ml-2">
        {taglist.map((tag) => (
          <li key={tag}>
            <h5 className="prose">
              <Link href={`/tags/${tag}`} className="text-base-content">
                {tag}
              </Link>
            </h5>
            <ul className="list list-disc list-inside prose">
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
          </li>
        ))}
      </ul>
    </>
  )
}
