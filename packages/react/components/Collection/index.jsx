// Dependencies
import {
  about,
  collection,
  tags,
  techniques,
  examples,
  requiredMeasurements,
  optionalMeasurements,
} from '@freesewing/collection'
import { capitalize, linkClasses, mutateObject } from '@freesewing/utils'
import { measurements as measurementsTranslations } from '@freesewing/i18n'
// Hooks
import React, { useState, Fragment } from 'react'
import { useFilter } from '@freesewing/react/hooks/useFilter'
// Components
import { Link as WebLink } from '@freesewing/react/components/Link'
import {
  CircleIcon,
  CisFemaleIcon,
  DocsIcon,
  FilterIcon,
  NewPatternIcon,
  ResetIcon,
  ShowcaseIcon,
} from '@freesewing/react/components/Icon'
import {
  lineDrawingsFront as lineDrawings,
  lineDrawingsBack,
} from '@freesewing/react/components/LineDrawing'
import { IconButton } from '@freesewing/react/components/Button'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { MissingLinedrawing } from '../LineDrawing/missing.jsx'
import { Popout } from '@freesewing/react/components/Popout'

/**
 * A component to show the FreeSewing collection and pick a design.
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} [props.Link = false] - A framework specific Link component for client-side routing
 * @param {boolean} [props.editor = false] - Set this to true when rendering inside the FreeSewing editor
 * @param {string} [props.linkTo = 'about'] - This controls where to link the design to. One of 'new', 'docs', or 'about'.
 * @param {functino} [props.onClick = false] - You can pass in an onClick handler rather than using links
 * @returns {JSX.Element}
 */
export const Collection = ({ Link = false, linkTo = 'about', editor = false, onClick = false }) => {
  if (!Link) Link = WebLink

  // State
  const [filter, setFilter] = useFilter()
  const [showFilters, setShowFilters] = useState(false)

  /*
   * Apply filter
   */
  const filtered = {}
  for (const d of collection) {
    let skip = false
    if (
      filter.tag &&
      filter.tag.filter((tag) => about[d].tags.includes(tag)).length < filter.tag.length
    )
      skip = true
    if (
      filter.tech &&
      filter.tech.filter((tech) => about[d].techniques.includes(tech)).length < filter.tech.length
    )
      skip = true
    if (filter.difficulty && filter.difficulty !== about[d].difficulty) skip = true
    if (!skip) filtered[d] = d
  }

  const updateFilter = (path, val) => {
    // Allow clicking the same difficulty to remove it as a filter
    if (path === 'difficulty' && val === filter.difficulty) val = 'unset'
    const newFilter = mutateObject({ ...filter }, path, val)
    setFilter(newFilter)
  }

  const toggle = (type, val) => {
    const current = filter[type] || []
    const newSet = new Set(current)
    if (newSet.has(val)) newSet.delete(val)
    else newSet.add(val)
    updateFilter(type, [...newSet])
  }

  return (
    <>
      <div className="max-w-7xl m-auto" data-component="Collection/Collection">
        <div className="flex flex-row flex-wrap gap-1 justify-center font-medium mb-2">
          {Object.keys(filtered)
            .sort()
            .map((d) =>
              onClick ? (
                <button
                  key={d}
                  onClick={() => onClick(d)}
                  className="text-secondary decoration-2 underline capitalize hover:decoration-4 hover:text-secondary bg-transparent border-0 font-medium p-0 text-base hover:cursor-pointer"
                >
                  {d}
                </button>
              ) : (
                <Link
                  key={d}
                  href={linkBuilders[linkTo](d)}
                  className="text-secondary decoration-2 underline capitalize hover:decoration-4 hover:text-secondary"
                >
                  {d}
                </Link>
              )
            )}
        </div>
        {showFilters ? (
          <>
            <h6 className="text-center mb-0 mt-4">
              Filtered Designs ({Object.keys(filtered).length}/{collection.length})
            </h6>
            <div className="flex flex-row gap-1 items-center justify-center flex-wrap my-2">
              <b>Tags:</b>
              {tags.map((tag) => (
                <button
                  key={tag}
                  className={`daisy-badge font-medium hover:shadow hover:cursor-pointer
                  ${
                    filter?.tag && Array.isArray(filter.tag) && filter.tag.includes(tag)
                      ? 'daisy-badge-success hover:daisy-badge-error'
                      : 'daisy-badge-primary hover:daisy-badge-success'
                  }`}
                  onClick={() => toggle('tag', tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="flex flex-row gap-1 items-center justify-center flex-wrap my-4">
              <b>Techniques</b>
              {techniques.sort().map((tech) => (
                <button
                  key={tech}
                  className={`daisy-badge font-medium hover:shadow
                 ${
                   filter?.tech && Array.isArray(filter.tech) && filter.tech.includes(tech)
                     ? 'daisy-badge daisy-badge-success hover:daisy-badge-error'
                     : 'daisy-badge daisy-badge-accent hover:daisy-badge-success'
                 }`}
                  onClick={() => toggle('tech', tech)}
                >
                  {tech}
                </button>
              ))}
            </div>
            <div className="flex flex-row gap-2 items-center justify-center flex-wrap my-4">
              <b>Difficulty:</b>
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  onClick={() => updateFilter('difficulty', score)}
                  key={score}
                  className={`daisy-btn daisy-btn-sm ${
                    filter.difficulty === score
                      ? 'daisy-btn-secondary daisy-btn-outline'
                      : 'daisy-btn-ghost'
                  }`}
                >
                  <Difficulty score={score} />
                </button>
              ))}
            </div>
            <div className="flex flex-row gap-4 items-center justify-center flex-wrap my-2">
              <button
                className="daisy-btn daisy-btn-secondary daisy-btn-outline"
                onClick={() => updateFilter('ld', !filter.ld)}
              >
                {filter.ld ? <CisFemaleIcon /> : <ShowcaseIcon />}
                {filter.ld ? 'Show Examples' : 'Show Line Drawings'}
              </button>
              <button
                className="daisy-btn daisy-btn-secondary daisy-btn-outline"
                onClick={() => setFilter({ ld: filter.ld })}
              >
                <ResetIcon />
                Clear Filters
              </button>
              <button
                className="daisy-btn daisy-btn-secondary daisy-btn-outline"
                onClick={() => setShowFilters(false)}
              >
                <FilterIcon />
                Hide Filters
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-row gap-4 items-center justify-center flex-wrap my-2">
            <button
              className="daisy-btn daisy-btn-secondary daisy-btn-outline"
              onClick={() => updateFilter('ld', !filter.ld)}
            >
              {filter.ld ? <ShowcaseIcon /> : <CisFemaleIcon />}
              {filter.ld ? 'Show Examples' : 'Show Line Drawings'}
            </button>
            <button
              className="daisy-btn daisy-btn-secondary daisy-btn-outline"
              onClick={() => setShowFilters(true)}
            >
              <FilterIcon />
              Show Filters
            </button>
          </div>
        )}
      </div>
      <div
        className={`grid grid-cols-2 gap-2 mt-4 justify-center sm:grid-cols-3 md:grid-cols-4 ${editor ? 'lg:grid-cols-6 2xl:grid-cols-12' : ''} mb-8`}
      >
        {Object.keys(filtered)
          .sort()
          .map((d) => (
            <DesignCard
              name={d}
              key={d}
              linkTo={linkTo}
              onClick={onClick}
              lineDrawing={filter.ld ? true : false}
            />
          ))}
      </div>
    </>
  )
}

const DesignCard = ({ name, lineDrawing = false, linkTo, Link, onClick }) => {
  if (!Link) Link = WebLink

  const LineDrawing = lineDrawing && lineDrawings[name] ? lineDrawings[name] : MissingLinedrawing
  const exampleImageUrl = examples.href[name] ? examples.href[name] : noExample
  const bg = { aspectRatio: '1/1.4' }
  if (!lineDrawing) {
    bg.backgroundImage = `url(${exampleImageUrl})`
    bg.backgroundSize = 'cover'
    bg.backgroundPosition = 'center center'
  }

  const inner = (
    <div
      className={`flex flex-col flex-nowrap justify-between gap-2 border-neutral-500 group-hover:border-secondary
      w-full h-full border border-2 border-solid p-0 relative rounded-lg`}
      style={bg}
    >
      <h5
        className={`text-center py-2 px-4 rounded-t m-0 group-hover:no-underline group-hover:bg-secondary/80 group-hover:text-secondary-content
      ${lineDrawing ? '' : 'bg-neutral/80'}`}
      >
        <span className={lineDrawing ? 'text-base-100-content' : 'text-neutral-content'}>
          {about[name].name}
        </span>
      </h5>
      {lineDrawing ? (
        <div className="flex-auto flex justify-center">
          <LineDrawing className="w-5/6 text-base-content" />
        </div>
      ) : (
        <span />
      )}
      <div
        className={`flex flex-row items-center justify-center py-1 px-2 rounded-b m-0
      ${lineDrawing ? '' : `text-neutral-content`}`}
      >
        <Difficulty score={about[name].difficulty} className="group-hover:text-secondary" />
      </div>
    </div>
  )

  return onClick ? (
    <button
      onClick={() => onClick(name)}
      className="hover:bg-secondary/10 rounded-lg group hover:no-underline bg-transparent border-0 hover:cursor-pointer p-0"
      title={about[name].description}
      data-component="Collection/DesignCard"
    >
      {inner}
    </button>
  ) : (
    <Link
      href={linkBuilders[linkTo](name)}
      className="hover:bg-secondary/10 rounded-lg group hover:no-underline"
      title={about[name].description}
      data-component="Collection/DesignCard"
    >
      {inner}
    </Link>
  )
}

/*
 * A helper component to show difficulety of a design
 *
 * @param {object} props - All React props
 * @param {number} props.score - The difficulty score of the design (1-5)
 */
const Difficulty = ({ score = 0, className = '' }) => (
  <div className={`flex flex-row items-center ${className}`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <CircleIcon key={i} fill={i < score ? true : false} className={`w-4 h-4`} />
    ))}
  </div>
)

const linkBuilders = {
  new: (design) =>
    `/editor/#s={%22design%22%3A%22${design.toLowerCase()}%22%2C%22view%22%3A%22draft%22}`,
  docs: (design) => `/docs/designs/${design.toLowerCase()}/`,
  about: (design) => `/designs/${design.toLowerCase()}/`,
}

const noExample =
  'https://imagedelivery.net/ouSuR9yY1bHt-fuAokSA5Q/a03ec4da-d29f-4dd6-1931-60aad603a800/public'

/**
 * A component to show info about a FreeSewing design
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} props.Link - A framework specific Link component for client-side routing
 * @param {string} props.design - The name/id of the design
 * @param {boolean} props.noDocsLink - Set this to true to not render a link to the documentation
 * @returns {JSX.Element}
 */
export const DesignInfo = ({ Link = false, design = false, noDocsLink = false }) => {
  if (!Link) Link = WebLink

  // State
  const [back, setBack] = useState(false)

  if (!design) return null

  // Line drawings
  const LineDrawing = lineDrawings[design] || MissingLinedrawing
  const LineDrawingBack = lineDrawingsBack[design] || null

  // Make sure these always hold arrays, that way we can just map() over them in the JSX output
  const codeBy = Array.isArray(about[design].code) ? about[design].code : [about[design].code]
  const designBy = Array.isArray(about[design].design)
    ? about[design].design
    : [about[design].design]
  const tags = about[design].tags || []
  const techniques = about[design].techniques || []

  const makeButton = (
    <div className={`grid grid-cols-1 gap-2 mb-4`}>
      <IconButton href={`/editor/#s={"design"%3A"${design}"%2C"view"%3A"draft"}`} color="primary">
        <NewPatternIcon className="w-8 h-8" />
        New {capitalize(design)} pattern
      </IconButton>
    </div>
  )
  const buttons = noDocsLink ? (
    makeButton
  ) : (
    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-2 mb-4`}>
      <IconButton href={`/docs/designs/${design}`} color="secondary">
        <DocsIcon className="w-8 h-8" />
        Documentation
      </IconButton>
      {makeButton}
    </div>
  )

  return (
    <>
      {about[design].block ? (
        <div>
          <Popout type="warning" title={`${design} is a block, not a pattern`}>
            <p>
              A block is a basic shape on which other patterns are based. They are sometimes also
              called slopers, although purists will argue that a block and a sloper are different
              things.
            </p>
            <p>
              Blocks are typically not made as-is but rather serve as a basis for other patterns.
            </p>
          </Popout>
        </div>
      ) : null}
      <div className="lg:hidden">{buttons}</div>
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-2`}>
        <div className="relative">
          <div className="tw top-0 left-0">{back ? <LineDrawingBack /> : <LineDrawing />}</div>
          {LineDrawingBack ? (
            <button
              className="absolute top-2 right-4 start-auto daisy-btn daisy-btn-neutral daisy-btn-outline daisy-btn-xs"
              onClick={() => setBack(!back)}
            >
              {back ? 'Front' : 'Back'} view
            </button>
          ) : null}
        </div>
        <div className="">
          <div className="mt-2 text-sm opacity-70 font-medium">Description</div>
          <span className="text-xl">{about[design].description}</span>

          <div className="mt-2 text-sm opacity-70 font-medium">By</div>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            {codeBy.map((code) => (
              <KeyVal key={code} k="code" val={code} color="secondary" />
            ))}
            {designBy.map((code) => (
              <KeyVal key={code} k="design" val={code} color="secondary" />
            ))}
          </div>

          <div className="mt-2 text-sm opacity-70 font-medium">Difficulty</div>
          <Difficulty score={about[design].difficulty} />

          {optionalMeasurements[design].length > 0 ? (
            <>
              <div className="mt-2 text-sm opacity-70 font-medium">Optional Measurements</div>
              <div className="">
                {optionalMeasurements[design].map((m, i) => (
                  <Fragment key={m}>
                    <Link
                      href={`/docs/measurements/${m.toLowerCase()}`}
                      key={m}
                      className={linkClasses}
                    >
                      {measurementsTranslations[m]}
                    </Link>
                    {i < optionalMeasurements[design].length - 1 ? <span>, </span> : null}
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}

          {requiredMeasurements[design].length > 0 ? (
            <>
              <div className="mt-2 text-sm opacity-70 font-medium">Required Measurements</div>
              <div className="">
                {requiredMeasurements[design].map((m, i) => (
                  <Fragment key={m}>
                    <Link
                      href={`/docs/measurements/${m.toLowerCase()}`}
                      key={m}
                      className={linkClasses}
                    >
                      {measurementsTranslations[m]}
                    </Link>
                    {i < requiredMeasurements[design].length - 1 ? <span>, </span> : null}
                  </Fragment>
                ))}
              </div>
            </>
          ) : null}

          <div className="mt-2 text-sm opacity-70 font-medium">Tags</div>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            {tags.map((tag) => (
              <Link
                key={tag}
                className="daisy-badge daisy-badge-primary font-medium hover:shadow hover:cursor-pointer"
                href={`/designs/#filter={"example"%3Atrue%2C"tag"%3A["${tag}"]}`}
              >
                <span className="text-primary-content">{tag}</span>
              </Link>
            ))}
          </div>
          <div className="mt-2 text-sm opacity-70 font-medium">Techniques</div>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            {techniques.map((tech) => (
              <Link
                key={tech}
                className="daisy-badge daisy-badge-accent font-medium hover:shadow hover:cursor-pointer"
                href={`/designs/#filter={"example"%3Atrue%2C"tech"%3A["${tech}"]}`}
              >
                <span className="text-accent-content">{tech}</span>
              </Link>
            ))}
          </div>

          <div className="mt-2 text-sm opacity-70 font-medium">Examples</div>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            <KeyVal
              k="FreeSewing"
              val="showcase"
              color="secondary"
              href={`/showcase/tags/${design}`}
              Link={Link}
            />
            <KeyVal
              k="Instagram"
              val={`#FreeSewing${capitalize(design)}`}
              color="secondary"
              href={`https://www.instagram.com/explore/search/keyword/?q=%23FreeSewing${capitalize(design)}`}
            />
          </div>

          <div className="mt-2 text-sm opacity-70 font-medium">Documentation</div>
          <div className="flex flex-row flex-wrap gap-1 items-center">
            <Link href={`/docs/designs/${design}/#notes`}>Designer Notes</Link>,
            <Link href={`/docs/designs/${design}/#needs`}>What You Need</Link>,
            <Link href={`/docs/designs/${design}/#fabric`}>Fabric Options</Link>,
            <Link href={`/docs/designs/${design}/#cutting`}>Cutting Instructions</Link>,
            <Link href={`/docs/designs/${design}/options/`}>Design Options</Link>,
            <Link href={`/docs/designs/${design}/instructions/`}>Sewing Instructions</Link>
          </div>
          <div className="my-4">{buttons}</div>
        </div>
      </div>
    </>
  )
}
