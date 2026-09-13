// Dependencies
import { capitalize, linkClasses, slugifyTitle, slugifyNoTrim, yyyymmdd } from '@freesewing/utils'
// Hooks
import React, { useState, useContext, Fragment } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useMorio } from '@freesewing/react/hooks/useMorio'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Components
import Markdown from 'react-markdown'
import { Popout } from '@freesewing/react/components/Popout'
import { Highlight } from '@freesewing/react/components/Highlight'
import { Tabs, Tab } from '@freesewing/react/components/Tab'
import { Link } from 'components/Link'
import {
  BoolYesIcon,
  BoolNoIcon,
  OkIcon,
  NoIcon,
  PlusIcon,
  TrashIcon,
} from '@freesewing/react/components/Icon'
import { PassiveImageInput, StringInput, UserInput } from '@freesewing/react/components/Input'
import { MarkdownInput } from '@freesewing/react/components/Markdown'
import { DesignInput } from '@freesewing/react/components/Collection'

const Tip = ({ children }) => <p className="italic opacity-70">{children}</p>

const Item = ({ title, ok, clear, children }) => (
  <div className={`mb-8 border-l-4 py-1 px-4 ${ok ? 'border-success' : 'border-error'}`}>
    <h4 className="flex flex-row gap-2 items-center p-0 mt-4 w-full justify-start">
      {ok ? <BoolYesIcon /> : <BoolNoIcon />}
      <div className="grow">{title}</div>
      {clear ? (
        <div>
          <button className="btn btn-sm btn-warning btn-outline" onClick={clear}>
            Clear
          </button>
        </div>
      ) : null}
    </h4>
    {children}
  </div>
)

const dataAsMd = ({ title, author, caption, intro, designs, body }, type) => {
  let md = `---
title: "${title}"
caption: "${caption}"
date: ${yyyymmdd(false, '-')}
intro: "${intro}"
authors:
  - ${author}`
  if (type === 'showcase')
    md += `
tags:
  ${designs.map((design) => `- "${design}"`).join('\n  ')}`
  md += `
---

${body}
`

  return md
}

export const CreatePost = ({ type = 'showcase' }) => {
  // Hooks
  const morio = useMorio()
  const { account } = useAccount()
  const { loading, setLoadingStatus } = useContext(LoadingStatusContext)

  // State
  const [authorIsMe, setAuthorIsMe] = useState(null)
  const [author, setAuthor] = useState(null)
  const [designs, setDesigns] = useState([])
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState(false)
  const [slugAvailable, setSlugAvailable] = useState(true)
  const [img, setImg] = useState(false)
  const [caption, setCaption] = useState('')
  const [intro, setIntro] = useState('')
  const [body, setBody] = useState('')
  const [extraImages, setExtraImages] = useState({})
  const [activeTab, setActiveTab] = useState('create')
  const [status, setStatus] = useState({})
  const [error, setError] = useState(false)
  const [preview, setPreview] = useState(false)

  // Method that submits the post to Morio EdA
  const submitPost = async () => {
    setLoadingStatus([true, `One moment please (processing images can take a while)`])
    const result = await morio.addShowcase({
      title,
      author: authorIsMe ? account.uuid : author,
      caption,
      intro,
      designs,
      body,
      slug,
      img,
      extraImages,
    })
    if (Array.isArray(result) && result[0] === 200 && result[1]?.result === 'ok') {
      setStatus(result[1])
      setLoadingStatus([true, `All done`, true, true])
      // Scroll back to top since the submit button is low on the page
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setError(result)
      setLoadingStatus([true, `Something went wrong`, true, true])
    }
  }

  const addImage = () => {
    const key = Date.now()
    const newImages = { ...extraImages }
    newImages[key] = null
    setExtraImages(newImages)
  }
  const removeImage = (key) => {
    const newImages = { ...extraImages }
    delete newImages[key]
    setExtraImages(newImages)
  }

  const setExtraImage = (key, img) => {
    const newImages = { ...extraImages }
    newImages[key] = img
    setExtraImages(newImages)
  }

  const updateDesigns = (design, type = 'add') => {
    if (type === 'add') {
      // Keep things unique
      setDesigns([...new Set([...designs, design])])
    } else {
      const newDesigns = new Set([...designs])
      newDesigns.delete(design)
      setDesigns([...newDesigns])
    }
  }

  const childProps = {
    type,
    authorIsMe,
    setAuthorIsMe,
    author,
    setAuthor,
    designs,
    setDesigns,
    title,
    setTitle,
    slug,
    setSlug,
    img,
    setImg,
    caption,
    setCaption,
    intro,
    setIntro,
    body,
    setBody,
    extraImages,
    setExtraImages,
    addImage,
    setExtraImage,
    account,
    slugAvailable,
    updateDesigns,
    removeImage,
  }

  if (status.id)
    return (
      <div className="w-full m-auto p-4 prose">
        <h2>Thank you for submitting this {type} post</h2>
        <p>
          Your submission will be reviewed by one of our moderators. If all is OK, it will be make
          its way onto our website although this can take a while depending on our workload.
        </p>
        <p>You can follow up the status of your submission with the link below:</p>
        <ul>
          <li>
            <a className={linkClasses} href={`/status/showcase/${status.id}`}>
              Showcase Status
            </a>
          </li>
        </ul>
        <p>
          This link will remain available for 90 days. By then, we should have long taken care of
          it.
        </p>
        <p>
          To summarize:{' '}
          <b>
            You did great <span role="img">💜</span> and we&apos;ll take it from here{' '}
            <span role="img">🙌</span>
          </b>
        </p>
        <div className="flex flex-row flex-wrap gap-4 items-center">
          <button className="btn btn-primary btn-outline" onClick={() => setStatus({})}>
            Back
          </button>
          <Link href={`/status/showcase/${status.id}`} className="btn btn-primary">
            Track Showcase Status
          </Link>
        </div>
      </div>
    )

  return (
    <>
      <div className="px-4">
        <Tabs tabs={['edit', 'preview']}>
          <Tab key="edit">
            <PostEditor {...childProps} />
          </Tab>
          <Tab key="preview">
            <PostPreview {...childProps} />
          </Tab>
        </Tabs>
      </div>
      <div className="px-4 max-w-lg m-auto my-8 text-center">
        {!(title && slug && img && (type === 'blog' || designs.length > 0)) && (
          <Popout note>
            <h5 className="text-left">You are missing the following:</h5>
            <ul className="text-left list list-inside list-disc ml-4">
              {type === 'showcase' && !author && <li>Maker</li>}
              {type === 'blog' && !author && <li>Author</li>}
              {type === 'showcase' && designs.length < 1 && <li>Design</li>}
              {!title && <li>Post Title</li>}
              {!slug && <li>Slug</li>}
              {!img && <li>Main Image</li>}
              {!intro && <li>Intro</li>}
            </ul>
          </Popout>
        )}
        <button
          className="btn btn-lg btn-primary capitalize"
          disabled={!(title && slug && img && intro && (type === 'blog' || designs.length > 0))}
          onClick={submitPost}
        >
          Submit {type} Post
        </button>
      </div>
    </>
  )
}

const PostPreview = ({ title, img, caption, body, extraImages }) => (
  <>
    <h1>{title}</h1>
    <img src={img} />
    <div className="text-sm text-center mb-4">{caption}</div>
    <Markdown urlTransform={(url) => url}>{imgPreviewMarkdown(body, extraImages)}</Markdown>
  </>
)

const PostEditor = ({
  type,
  authorIsMe,
  setAuthorIsMe,
  author,
  setAuthor,
  designs,
  setDesigns,
  title,
  setTitle,
  slug,
  setSlug,
  slugAvailable,
  img,
  setImg,
  caption,
  setCaption,
  intro,
  setIntro,
  body,
  setBody,
  extraImages,
  addImage,
  setExtraImage,
  updateDesigns,
  removeImage,
}) => (
  <>
    {type === 'showcase' && (
      <>
        <AuthorChoice {...{ author, setAuthor, authorIsMe, setAuthorIsMe }} />
        <DesignsChoice {...{ designs, setDesigns, updateDesigns }} i />
      </>
    )}
    <TitleChoice {...{ title, setTitle }} />
    <SlugChoice {...{ slug, setSlug, title }} />

    <Item title="Main Image" ok={img?.length > 3}>
      <Tip>
        The main image will be shown at the top of the post, and as the only image on the {type}{' '}
        index page.
      </Tip>
      {img ? (
        <div className="my-2 relative">
          <img src={img} className="rounded-lg shadow" style={{ maxHeight: '220px' }} />
          <button
            onClick={() => setImg(undefined)}
            className="btn btn-error absolute bottom-4 left-4"
            title="Remove this image"
          >
            <TrashIcon />
          </button>
        </div>
      ) : (
        <PassiveImageInput imgType={type} imgSlug={slug} legend="image" update={setImg} />
      )}
    </Item>
    <Item title="Main Image Caption" ok={caption.length > 3}>
      <Tip>
        The caption is the text that goes under the main image. Can include copyrights/credits.
        Markdown is allowed.
      </Tip>
      <MarkdownInput current={caption} update={setCaption} />
    </Item>
    <Item title="Intro" ok={intro.length > 3}>
      <Tip>A brief paragraph that will be shown on post previews on social media and so on.</Tip>
      <StringInput current={intro} update={setIntro} />
    </Item>
    <Item title="Additional Images" ok={1}>
      <Tip>Here you can optionally add additional images to include in the post body.</Tip>
      {Object.keys(extraImages).map((key) => {
        const markup = `![The image alt goes here](__EXTRA_IMAGE_${key}__ "The image caption/title goes here")`
        return (
          <Fragment key={key}>
            {extraImages[key] ? (
              <div className="my-2 relative">
                <img
                  src={extraImages[key]}
                  className="rounded-lg shadow"
                  style={{ maxHeight: '220px' }}
                />
                <button
                  onClick={() => removeImage(key)}
                  className="btn btn-error absolute bottom-4 left-4"
                  title="Remove this image"
                >
                  <TrashIcon />
                </button>
              </div>
            ) : (
              <PassiveImageInput
                imgType={type}
                imgSlug={slug}
                legend="image"
                update={(img) => setExtraImage(key, img)}
              />
            )}
            {extraImages[key] && (
              <>
                <p className="text-sm">
                  To include this image in your post, use this markdown snippet below:
                  <br />
                  <small>
                    (the <code>__EXTRA_IMAGE_{key}__</code> part will automatically be replaced)
                  </small>
                </p>
                <Highlight language="md" title="MarkDown">
                  {markup}
                </Highlight>
                <p className="text-right">
                  <button
                    className="btn btn-sm btn-secondary btn-outline"
                    onClick={() => setBody(body + '\n\n' + markup)}
                  >
                    Add to post body
                  </button>
                </p>
              </>
            )}
          </Fragment>
        )
      })}
      <button className="btn btn-secondary mt-2" onClick={addImage}>
        <PlusIcon /> Add Image
      </button>
    </Item>
    <Item title="Post Body" ok={body.length > 3}>
      <Tip>The actual post body. Supports Markdown.</Tip>
      <MarkdownInput
        current={body}
        previewCurrent={imgPreviewMarkdown(body, extraImages)}
        update={setBody}
        markdownOptions={{
          urlTransform: (url) => url,
        }}
      />
    </Item>
  </>
)

export const imgPreviewMarkdown = (markdown, imgs) => {
  let md = markdown
  for (const [key, img] of Object.entries(imgs)) {
    md = md.replaceAll(`__EXTRA_IMAGE_${key}__`, img)
  }

  return md
}

const AuthorChoice = ({ author, setAuthor, authorIsMe, setAuthorIsMe }) => {
  const clear = () => {
    setAuthor(null)
    setAuthorIsMe(null)
  }

  if (authorIsMe === null)
    return (
      <Item title="Maker / Author" ok={author}>
        <div className="flex flex-col gap-2 my-4">
          <button className="btn btn-lg btn-secondary w-full" onClick={() => setAuthorIsMe(true)}>
            I am the Maker / Author
          </button>
          <button
            className="btn btn-secondary btn-outline w-full"
            onClick={() => setAuthorIsMe(false)}
          >
            I am submitting this on behalf of someone else
          </button>
        </div>
      </Item>
    )
  else if (authorIsMe === true)
    return (
      <Item title="Maker / Author" ok={true} clear={clear}>
        <p>You are the Marker / Author</p>
      </Item>
    )
  else
    return (
      <Item title="Maker / Author" ok={author} clear={author ? clear : false}>
        <Tip>
          Enter the Username, UUID, or email address of the person who made this (if you know it).
        </Tip>
        <StringInput
          legend="Maker / Author"
          labelBL={author ? `Author is user #${author}` : undefined}
          update={setAuthor}
          current={author}
          valid={(val) => val !== ''}
        />
      </Item>
    )
}

const DesignsChoice = ({ designs, setDesigns, updateDesigns }) => {
  const [addMore, setAddMore] = useState(true)
  const addOne = (design) => {
    setAddMore(false)
    updateDesigns(design, 'add')
  }
  const clear = () => {
    setAddMore(true)
    setDesigns([])
  }

  return (
    <Item
      title="Featured Designs"
      ok={designs.length > 0}
      clear={designs.length > 0 ? clear : false}
    >
      {designs.length > 0 ? (
        <div className="text-base flex flex-row flex-wrap items-center gap-2">
          {designs.map((d) => (
            <button
              className="btn btn-secondary btn-sm hover:btn-error"
              key={d}
              onClick={() => updateDesigns(d, 'del')}
            >
              {capitalize(d)}
            </button>
          ))}
          {addMore ? null : (
            <button className="btn btn-neutral btn-outline btn-sm" onClick={() => setAddMore(true)}>
              Add another featured design...
            </button>
          )}
        </div>
      ) : (
        <Tip>Select one or more designs that are featured in this post.</Tip>
      )}
      {addMore || designs.length < 1 ? (
        <DesignInput
          legend="Available Designs"
          update={addOne}
          firstOption="Please choose a design"
          buttons
        />
      ) : null}
    </Item>
  )
}

const TitleChoice = ({ title, setTitle }) => {
  const clear = () => setTitle('')

  return (
    <Item title="Post Title" ok={title.length > 10} clear={title ? clear : false}>
      <Tip>Give your post a title. A good title is more than just a few words.</Tip>
      <StringInput
        update={setTitle}
        legend="Post Title"
        placeholder="A Simon shirt in watermelon print by Jaco"
        current={title}
      />
    </Item>
  )
}

const SlugChoice = ({ slug, setSlug, title }) => {
  const clear = () => setSlug('')

  return (
    <Item title="Post Slug" ok={slug.length > 3} clear={slug.length > 3 ? clear : false}>
      <Tip>
        The slug is the part of the URL that uniquely identifies the post.
        <br />
        <small>
          We can{' '}
          <button className={linkClasses} onClick={() => setSlug(slugifyTitle(title))}>
            generate a slug based on your title
          </button>
          , but a hand-crafted one can yield a prettier URL.
        </small>
      </Tip>
      <StringInput
        legend="Slug"
        placeholder="watermelon-simon"
        update={(val) => setSlug(slugifyNoTrim(val))}
        current={slug || ''}
        valid={(val) => val.length > 3}
        labelBL={
          !slug
            ? 'Please enter a slug'
            : slug.length < 4
              ? 'Please use a longer slug'
              : 'Looks good'
        }
      />
    </Item>
  )
}
