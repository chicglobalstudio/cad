// Dependencies
import { linkClasses } from '@freesewing/utils'
// Hooks
import React, { useState, useEffect, useContext } from 'react'
import { useBackend } from '@freesewing/react/hooks/useBackend'
import { useMorio } from '@freesewing/react/hooks/useMorio'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Components
import { Link } from 'components/Link'
import { PostByline } from 'components/Post'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { KvTable } from '@freesewing/react/components/Table'
import { RightIcon } from '@freesewing/react/components/Icon'
import { TimeAgo } from '@freesewing/react/components/Time'
import { Markdown } from '@freesewing/react/components/Markdown'
import { Popout } from '@freesewing/react/components/Popout'
import { MiniTip } from '@freesewing/react/components/Mini'

export const ShowcaseStatus = ({ id = false }) =>
  id ? <ShowcaseStatusDetail id={id} /> : <ShowcaseStatusOverview />

export const ShowcaseStatusDetail = () => {
  return <p>Detail Here</p>
}

export const ShowcaseStatusOverview = () => {
  const [error, setError] = useState(true)
  const [refresh, setRefresh] = useState(0)
  const [data, setData] = useState({})
  const morio = useMorio()
  const { loading, setLoadingStatus } = useContext(LoadingStatusContext)

  useEffect(() => {
    const getList = async () => {
      let result
      try {
        setLoadingStatus([true, `One moment please, contacting Morio EdA`])
        result = await morio.getShowcaseStatus()
        if (Array.isArray(result) && result[0] === 200 && result[1]) {
          setData(result[1])
          setLoadingStatus([
            true,
            Object.keys(result[1]).length > 0
              ? `Loaded ${Object.keys(result[1]).length} submitted showcases`
              : `No submitted showcases found`,
            true,
            true,
          ])
        }
      } catch (err) {
        setError(err)
        setLoadingStatus([
          true,
          'Failed to load submitted showcases. This is unexpected.',
          true,
          false,
        ])
      }
    }
    getList()
  }, [refresh])

  const reload = (
    <button className="btn btn-primary btn-outline" onClick={() => setRefresh(refresh + 1)}>
      Reload Data
    </button>
  )

  if (Object.keys(data).length > 0)
    return (
      <>
        {Object.entries(data).map(([id, data]) => (
          <ShowcaseSubmission key={id} {...{ id, data }} />
        ))}
        {reload}
      </>
    )

  return null
}

const ShowcaseSubmission = ({ id, data }) => {
  return (
    <details name="list" className="my-1 rounded group border border-2 border-secondary/30">
      <summary
        className={`flex flex-row flex-wrap gap-2 items-center hover:bg-secondary/30
        hover:cursor-pointer group-open:bg-secondary/20 px-2`}
      >
        <RightIcon className="w-6 h-6 group-open:rotate-90 transition-all duration-200" />
        <h5 className="grow">{data.input.title}</h5>
        <em>
          <b>
            <TimeAgo iso={new Date(Number(id)).toISOString()} />
          </b>{' '}
          by{' '}
          <b>
            <Author uuid={data.input.author} />
          </b>
        </em>
      </summary>
      <ShowcasePreview {...data.input} id={id} />
    </details>
  )
}

const Author = ({ uuid }) => {
  const backend = useBackend()
  const [name, setName] = useState(uuid)

  useEffect(() => {
    const getAuthor = async () => {
      let result
      try {
        result = await backend.getUserProfile(uuid)
        if (Array.isArray(result) && result[0] === 200 && result[1]) {
          setName(result[1].profile.username)
        }
      } catch (err) {
        console.warn(err)
      }
    }
    getAuthor()
  }, [uuid])

  return name
}

export const ShowcasePreview = ({
  id,
  title,
  author,
  caption,
  img,
  extraImages,
  body,
  intro,
  designs = [],
}) => {
  const meta = { title, authors: [author], caption, date: new Date(Number(id)) }

  return (
    <article className="p-4">
      <h1>{title}</h1>
      <div className="text-sm italic px-2 text-right">
        <PostByline post={meta} />
      </div>
      <figure>
        <img src={img} className="w-full rounded shadow-lg" />
        <figcaption className="text-center italic text-sm mt-2 mb-4">{caption}</figcaption>
      </figure>
      <section className="prose" id="post-content">
        <Markdown>{body}</Markdown>
      </section>
      <MiniTip>
        Designs featured:
        {designs.sort().map((tag) => (
          <Link key={tag} href={`/showcase/tags/${tag}`}>
            <b className="capitalize px-1">{tag}</b>
          </Link>
        ))}
      </MiniTip>
    </article>
  )
}
