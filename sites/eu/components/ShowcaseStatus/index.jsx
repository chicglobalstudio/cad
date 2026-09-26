// Dependencies
import { linkClasses } from '@freesewing/utils'
import { imgPreviewMarkdown } from 'components/AddShowcase'
// Hooks
import React, { useState, useEffect, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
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
import { ShowcaseFeaturedDesigns } from 'components/Showcase'
import { Highlight } from '@freesewing/react/components/Highlight'
import { Moderator } from 'components/Moderator'
import { RoleOnly } from '@freesewing/react/components/Role'
import { MarkdownInput } from '@freesewing/react/components/Markdown'

export const ShowcaseStatus = ({ id = false }) =>
  id ? <ShowcaseStatusDetail id={id} /> : <ShowcaseStatusOverview />

async function updateShowcase(action = 'approve', id, morio, onSuccess, onError, comment) {
  let result
  try {
    if (action === 'approve') result = await morio.approveShowcase(id)
    else if (action === 'flag') result = await morio.flagShowcase(id)
    else if (action === 'delete') result = await morio.deleteShowcase(id)
    else if (action === 'comment') {
      console.log('commenting on showcase', { id, comment })
      result = await morio.commentOnShowcase(id, comment)
    } else if (action === 'publish') result = await morio.publishShowcase(id)
  } catch (err) {
    onError(err)
  }

  if ([200, 204].includes(result?.[0])) onSuccess()
  else onError()
}

// Pretty messages while loading
const msgs = {
  approve: 'Approving showcase submission',
  flag: 'Flagging showcase submission',
  delete: 'Removing showcase submission',
  comment: 'Adding comment to showcase submission',
  publish: 'Starting worflow to create merge request (this will take a while)',
}

// Pretty versions of the status (when it needs a pretty version only
const statuses = {
  open: (
    <span className="badge badge-primary badge-sm">
      <b>OPEN</b>
    </span>
  ),
  pr_created: (
    <span className="badge badge-success badge-sm">
      <b>PR CREATED</b>
    </span>
  ),
}

export const ShowcaseStatusOverview = () => {
  const [error, setError] = useState(true)
  const [refresh, setRefresh] = useState(0)
  const [data, setData] = useState({})
  const { token } = useAccount()
  const morio = useMorio(token)
  const { loading, setLoadingStatus } = useContext(LoadingStatusContext)

  // Helper method for updates
  const update = (action, id, comment) => {
    setLoadingStatus([true, msgs[action], false])
    return updateShowcase(
      action,
      id,
      morio,
      () => {
        setLoadingStatus([
          true,
          `Completed ${action} moderation action, will reload data`,
          true,
          true,
        ])
        setRefresh(refresh + 1)
      },
      (err) => {
        setLoadingStatus([
          true,
          'Failed to update submitted showcases. This is unexpected.',
          true,
          false,
        ])
        setError(err)
      },
      comment
    )
  }

  useEffect(() => {
    const getList = async () => {
      let result
      try {
        setLoadingStatus([true, `Contacting Morio backend`])
        result = await morio.getShowcaseStatus()
        console.log({ result })
        if (Array.isArray(result)) {
          if (result[0] === 200) {
            setData(result[1])
            setLoadingStatus([
              true,
              `Loaded ${Object.keys(result[1]).length} submitted showcases`,
              true,
              true,
            ])
          } else if (result[0] === 204) {
            setData({})
            setLoadingStatus([true, `No submitted showcases found`, true, true])
          } else {
            setData({})
            setLoadingStatus([
              true,
              'Failed to load submitted showcases. This is unexpected.',
              true,
              false,
            ])
          }
        } else {
          console.log({ result })
        }
      } catch (err) {
        console.log(err)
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
          <ShowcaseSubmission key={id} {...{ id, data, update }} />
        ))}
        {reload}
      </>
    )

  return (
    <>
      <Popout type="note" title="Your work here is done">
        Currently, there are no showcase submissions to moderate.
      </Popout>
      <AddOne />
    </>
  )
}

const AddOne = () => (
  <Popout type="link" title="Add a showcase">
    You can submit your own showcase <Link href="/add/showcase">on this page</Link>.
  </Popout>
)

const ShowcaseSubmission = ({ id, data, ...props }) => {
  const approvals = Object.keys(data.moderation?.approvedBy || {}).length
  const comments = Object.keys(data.moderation?.comments || {}).length
  const flags = Object.keys(data.moderation?.flaggedBy || {}).length

  return (
    <details name="list" className="my-1 rounded group border border-2 border-secondary/30">
      <summary className="hover:bg-secondary/30 hover:cursor-pointer group-open:bg-secondary/20 px-2 flex flex-row gap-4 py-1 items-center">
        <RightIcon className="w-6 h-6 group-open:rotate-90 transition-all duration-200" />
        <div className="flex flex-col w-full pr-2 prose">
          <div className="flex flex-row flex-wrap gap-2 py-1 w-full items-center">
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
          </div>
          <div className="pb-1 flex flex-row items-end gap-2 w-full">
            <div className="grow">{statuses[data.status] || null}</div>
            <div className="flex flex-row flex-wrap gap-2 py-1 items-center">
              {approvals ? <KeyVal k="Approvals" small val={approvals} color="success" /> : null}
              {flags ? <KeyVal k="Flagged" small val={flags} color="warning" /> : null}
              {comments ? <KeyVal k="Comments" small val={comments} color="info" /> : null}
            </div>
          </div>
        </div>
      </summary>
      <h4 className="prose px-4 border-b-2 border-base-300">Data</h4>
      <ShowcaseData {...data} id={id} />
      <h4 className="prose px-4 border-b-2 border-base-300">Comments</h4>
      <ShowcaseComments comments={data.moderation.comments} id={id} />
      <h4 className="prose px-4 border-b-2 border-base-300">Preview</h4>
      <ShowcasePreview {...data.input} id={id} />
      <h4 className="prose px-4 border-b-2 border-base-300">Moderation</h4>
      <ShowcaseModeration id={id} {...props} />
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

export const ShowcaseData = ({ input, moderation }) => (
  <>
    <KvTable>
      <tr>
        <td>Designs</td>
        <td>{input.designs.join(', ')}</td>
      </tr>
      {['title', 'slug', 'author', 'caption', 'intro'].map((item) => (
        <tr key={item}>
          <td className="capitalize">{item}</td>
          <td>{input[item]}</td>
        </tr>
      ))}
      <tr>
        <td>Main Image</td>
        <td>
          <img src={input.img} className="w-64" />
        </td>
      </tr>
      <tr>
        <td>Extra Images</td>
        <td>
          {Object.values(input.extraImages).map((img, i) => (
            <img key={i} src={img} className="w-64" />
          ))}
        </td>
      </tr>
      <tr>
        <td>Body</td>
        <td>
          <pre className="whitespace-pre-wrap">{input.body}</pre>
        </td>
      </tr>
      <tr>
        <td>Approved&nbsp;by</td>
        <td>
          {Object.keys(moderation.approvedBy).length > 0 ? (
            Object.keys(moderation.approvedBy).map((uuid) => (
              <span className="badge badge-success font-bold" key={uuid}>
                <Moderator uuid={uuid} bare />
              </span>
            ))
          ) : (
            <span className="badge badge-warning font-bold">nobody</span>
          )}
        </td>
      </tr>
      <tr>
        <td>Flagged&nbsp;by</td>
        <td>
          {Object.keys(moderation.flaggedBy).length > 0 ? (
            Object.keys(moderation.flaggedBy).map((uuid) => (
              <span className="badge badge-error font-bold" key={uuid}>
                <Moderator uuid={uuid} bare />
              </span>
            ))
          ) : (
            <span className="badge badge-success font-bold">nobody</span>
          )}
        </td>
      </tr>
    </KvTable>
  </>
)

export const ShowcaseComments = ({ comments = {} }) =>
  Object.keys(comments).length > 0 ? (
    Object.keys(comments).map((ts) => (
      <div key={ts} className="m-4 my-2 p-2">
        <b>
          <em>
            <TimeAgo iso={new Date(Number(ts)).toISOString()} /> by{' '}
            <Moderator uuid={comments[ts].by} />
          </em>
        </b>
        <div className="bg-base-200 prose rounded p-2 px-4 shadow mt-1">
          <Markdown>{comments[ts].comment}</Markdown>
        </div>
      </div>
    ))
  ) : (
    <div key={td} className="m-4 my-2 p-2">
      <span className="badge badge-success font-bold">none</span>
    </div>
  )

export const ShowcasePreview = ({
  id,
  title,
  author,
  caption,
  img,
  extraImages = {},
  body,
  intro,
  designs = [],
}) => {
  const meta = { title, authors: [author], caption, date: new Date(Number(id)) }

  return (
    <article className="p-4">
      <h1 className="prose">{title}</h1>
      <div className="text-sm italic px-2 text-right">
        <PostByline post={meta} />
      </div>
      <figure>
        <img src={img} className="w-full rounded shadow-lg" />
        <figcaption className="text-center italic text-sm mt-2 mb-4">{caption}</figcaption>
      </figure>
      <section className="prose" id="post-content">
        <Markdown urlTransform={(url) => url}>{imgPreviewMarkdown(body, extraImages)}</Markdown>
      </section>
      <ShowcaseFeaturedDesigns tags={designs} />
    </article>
  )
}

export const ShowcaseModeration = ({ id, update }) => {
  const [msg, setMsg] = useState('')
  const [addComment, setAddComment] = useState(false)

  const saveComment = () => {
    setAddComment(false)
    update('comment', id, msg)
  }

  return (
    <div className="p-2 prose">
      <ul>
        <li>
          <b>Approve</b> a showcase if everything looks good
        </li>
        <li>
          <b>Comment</b> on a showcase if it needs work or have something to say
        </li>
        <li>
          <b>Flag</b> a showcase if you suspect spam or abuse
        </li>
      </ul>
      <div className="flex flex-row flex-wrap gap-2 items-center p-4 prose">
        <button className="btn btn-success" onClick={() => update('approve', id)}>
          Approve Showcase
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setAddComment(true)}
          disabled={addComment}
        >
          Comment on Showcase
        </button>
        <button className="btn btn-warning" onClick={() => update('flag', id)}>
          Flag Showcase
        </button>
      </div>
      {addComment ? (
        <div>
          <h5>Add comment</h5>
          <MarkdownInput current={msg} update={setMsg} />
          <div className="flex flex-row flex-wrap gap-2 items-center p-4 prose">
            <button className="btn btn-secondary" onClick={saveComment} disabled={msg.length < 2}>
              Save Comment
            </button>
            <button className="btn btn-secondary btn-outline" onClick={() => setAddComment(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : null}
      <div className="flex flex-row flex-wrap gap-2 items-center p-4 prose">
        <RoleOnly role="admin">
          <button className="btn btn-primary" onClick={() => update('publish', id)}>
            Create Pull Request
          </button>
          <button className="btn btn-error" onClick={() => update('delete', id)}>
            Delete Showcase Submission
          </button>
        </RoleOnly>
      </div>
    </div>
  )
}
