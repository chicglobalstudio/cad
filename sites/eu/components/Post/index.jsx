// Dependencies
import postAuthors from 'prebuild/authors.json' with { type: 'json' }
//import { imageStaticUrl } from '@freesewing/utils'
// Components
import { TimeAgo } from '@freesewing/react/components/Time'
import { Link } from 'components/Link'

// This uuid represents an anonymous user (or when we have no author info)
export const PostByline = ({ post = {}, noLinks = false }) => {
  const { authors = ['f2076abd-c81e-4844-a292-adbd1ca80270'], date = '2026-06-06' } = post

  const by = []
  let i = 1
  for (const authorId of Array.isArray(authors) ? authors : [authors]) {
    const author = postAuthors[authorId.toString()] || { username: 'FIXME', uuid: 'none' }
    if (i % 2 === 0) by.push(<span> and </span>)
    i++
    by.push(
      noLinks ? (
        <b key={authorId}>{author.username}</b>
      ) : (
        <Link
          key={authorId}
          href={`/users/${authorId}`}
          title={`Show the profile of ${author.username}`}
        >
          {author.username}
        </Link>
      )
    )
  }

  return (
    <>
      <TimeAgo iso={new Date(date).toISOString()} />
      <span> by </span>
      {...by}
    </>
  )
}
