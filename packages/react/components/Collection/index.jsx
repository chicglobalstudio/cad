// Dependencies
import { atomWithHash } from 'jotai-location'
import { about, collection, tags, techniques, examples } from '@freesewing/collection'
import { capitalize, linkClasses, mutateObject } from '@freesewing/utils'
import { measurements as measurementsTranslations } from '@freesewing/i18n'
// Hooks
import React, { useState, Fragment } from 'react'
import { useAtom } from 'jotai'
// Components
import { Link as WebLink } from '@freesewing/react/components/Link'
import {
  CircleIcon,
  CisFemaleIcon,
  DocsIcon,
  FilterIcon,
  FlipIcon,
  NewPatternIcon,
  ResetIcon,
  ShowcaseIcon,
  FreeSewingIcon,
} from '@freesewing/react/components/Icon'
import {
  lineDrawingsFront as lineDrawings,
  lineDrawingsBack,
  MissingLinedrawing,
} from '@freesewing/react/components/LineDrawing'
import { IconButton } from '@freesewing/react/components/Button'
import { KeyVal } from '@freesewing/react/components/KeyVal'
import { Popout } from '@freesewing/react/components/Popout'
import { Fieldset } from '@freesewing/react/components/Input'

/*
 * These are here as a bit of a workaround to avoid
 * circular dependencies by importing useFilter
 */
const filterAtom = atomWithHash('filter', {})
const useCollectionFilter = () => useAtom(filterAtom)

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
  const [filter, setFilter] = useCollectionFilter()
  const [showFilters, setShowFilters] = useState(true)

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
                  className="text-primary decoration-2 underline capitalize hover:decoration-4 hover:text-primary bg-transparent border-0 font-medium p-0 text-base hover:cursor-pointer"
                >
                  {d}
                </button>
              ) : (
                <Link
                  key={d}
                  href={linkBuilders[linkTo](d)}
                  className="text-primary decoration-2 underline capitalize hover:decoration-4 hover:text-primary"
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
                  className={`badge font-medium hover:shadow hover:cursor-pointer
                  ${
                    filter?.tag && Array.isArray(filter.tag) && filter.tag.includes(tag)
                      ? 'badge-primary hover:badge-error'
                      : 'badge border-primary hover:badge-primary'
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
                  className={`badge font-medium hover:shadow
                 ${
                   filter?.tech && Array.isArray(filter.tech) && filter.tech.includes(tech)
                     ? 'badge-primary hover:badge-error'
                     : 'badge border-primary hover:badge-primary'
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
                  className={`btn btn-sm hover:btn-primary ${
                    filter.difficulty === score ? 'btn-primary btn-outline' : 'btn-ghost'
                  }`}
                >
                  <Difficulty score={score} />
                </button>
              ))}
            </div>
            <div className="flex flex-row gap-4 items-center justify-center flex-wrap my-2">
              <button
                className="btn btn-primary btn-outline"
                onClick={() => updateFilter('ld', !filter.ld)}
              >
                {filter.ld ? <CisFemaleIcon /> : <ShowcaseIcon />}
                {filter.ld ? 'Show Examples' : 'Show Line Drawings'}
              </button>
              <button
                className="btn btn-primary btn-outline"
                onClick={() => setFilter({ ld: filter.ld })}
              >
                <ResetIcon />
                Clear Filters
              </button>
              <button className="btn btn-primary btn-outline" onClick={() => setShowFilters(false)}>
                <FilterIcon />
                Hide Filters
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-row gap-4 items-center justify-center flex-wrap my-2">
            <button
              className="btn btn-primary btn-outline"
              onClick={() => updateFilter('ld', !filter.ld)}
            >
              {filter.ld ? <ShowcaseIcon /> : <CisFemaleIcon />}
              {filter.ld ? 'Show Examples' : 'Show Line Drawings'}
            </button>
            <button className="btn btn-primary btn-outline" onClick={() => setShowFilters(true)}>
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
      className={`flex flex-col flex-nowrap justify-between gap-2 border-neutral-500 group-hover:border-primary
      w-full h-full border border-2 border-solid p-0 relative rounded-lg`}
      style={bg}
    >
      <h5
        className={`text-center py-2 px-4 rounded-t m-0 group-hover:no-underline group-hover:bg-primary/80 group-hover:text-primary-content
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
        <Difficulty score={about[name].difficulty} className="group-hover:text-primary" />
      </div>
    </div>
  )

  return onClick ? (
    <button
      onClick={() => onClick(name)}
      className="hover:bg-primary/10 rounded-lg group hover:no-underline bg-transparent border-0 hover:cursor-pointer p-0"
      title={about[name].description}
      data-component="Collection/DesignCard"
    >
      {inner}
    </button>
  ) : (
    <Link
      href={linkBuilders[linkTo](name)}
      className="hover:bg-primary/10 rounded-lg group hover:no-underline"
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
 * @param {boolean} props.isLocal - True when this is rendered on the design documentation page,making anchor links local
 * @returns {JSX.Element}
 */
export const DesignInfo = ({ Link = false, design = false, isLocal = false }) => {
  if (!Link) Link = WebLink

  // State
  const [back, setBack] = useState(false)

  if (!design) return null

  // Line drawings
  const LineDrawing = lineDrawings[design] || MissingLinedrawing
  const LineDrawingBack = lineDrawingsBack[design] || null

  // Some showcases that exist on the site are using legacy designs that are not in the collection
  // So in a case like this, things will break, so this is how we handle that.
  const meta = about[design] ? about[design] : { legacy: true }

  if (meta.legacy)
    return (
      <Popout type="warning" title={<h4>{`${capitalize(design)} is a legacy design`}</h4>}>
        <p>This design has been retired, and is no longer maintained by FreeSewing.</p>
      </Popout>
    )

  // Make sure these always hold arrays, that way we can just map() over them in the JSX output
  const codeBy = Array.isArray(meta.code) ? meta.code : [meta.code]
  const designBy = Array.isArray(meta.design) ? meta.design : [meta.design]
  const tags = meta.tags || []
  const techniques = meta.techniques || []

  return (
    <Popout title={<h4>{meta.name || design}</h4>}>
      {/* flex row for horizontally spaced text and linedrawing */}
      <div className={`flex flex-row flex-wrap gap-4`}>
        {/* flex col for vertically spaced text */}
        <div className="flex flex-col gap-2 max-w-6xl pl-2">
          {/* description */}
          <div className="text-xl">{meta.description}</div>

          {/* create pattern button */}
          <div className="flex flex-row justify-start my-4">
            <Link
              className="btn btn-primary xl:btn-lg"
              href={`/editor/#s={"design"%3A"${design}"%2C"view"%3A"draft"}`}
            >
              Create a bespoke {capitalize(design)} pattern
            </Link>
          </div>

          {/* documentation */}
          <ul className="font-medium text-lg">
            {isLocal ? null : (
              <li>
                <Link href={`/docs/designs/${design}`}>{meta.name || design} documentation</Link>
              </li>
            )}
            <li>
              <Link href={`/showcase/tags/${design}`}>Examples</Link>
            </li>
            {Object.entries({
              notes: 'Designer Notes',
              needs: 'What You Need',
              fabric: 'Fabric Options',
              cutting: 'Cutting Instructions',
            }).map(([anchor, title]) => (
              <li key={anchor}>
                {isLocal ? (
                  <a href={`#${anchor}`}>{title}</a>
                ) : (
                  <Link href={`/docs/designs/${design}/#${anchor}`}>{title}</Link>
                )}
              </li>
            ))}
            <li>
              <Link href={`/docs/designs/${design}/instructions/`}>Sewing Instructions</Link>
            </li>
            <li>
              <Link href={`/docs/designs/${design}/options/`}>Design Options</Link>
            </li>
          </ul>
        </div>

        {/* linedrawing */}
        <div className="relative">
          <div className="top-0 left-0 max-w-md">
            {back ? <LineDrawingBack /> : <LineDrawing />}
          </div>
          {LineDrawingBack ? (
            <button
              className="absolute top-2 left-2 start-auto btn btn-primary btn-circle btn-sm btn-outline"
              onClick={() => setBack(!back)}
            >
              <FlipIcon />
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-row flex-wrap items-start gap-1">
        {/* difficulty */}
        <b className="flex flex-row flex-wrap gap-2 pr-4">
          Difficulty:
          <Difficulty score={meta.difficulty} />
        </b>

        {/* tags */}
        {tags.length > 0 ? (
          <div className="flex flex-row flex-wrap gap-1 items-center pr-4">
            <b>Tags:</b>
            {tags.map((tag) => (
              <Link
                key={tag}
                className="badge badge-primary badge-sm badge-outline font-bold hover:bg-primary hover:text-primary-content"
                href={`/designs/#filter={"example"%3Atrue%2C"tag"%3A["${tag}"]}`}
              >
                {tag}
              </Link>
            ))}
          </div>
        ) : null}

        {/* techniques */}
        {techniques.length > 0 ? (
          <div className="flex flex-row flex-wrap gap-1 items-center pr-4">
            <b>Techniques:</b>
            {techniques.map((tech) => (
              <Link
                key={tech}
                className="badge badge-primary badge-sm badge-outline font-bold hover:bg-primary hover:text-primary-content"
                href={`/designs/#filter={"example"%3Atrue%2C"tech"%3A["${tech}"]}`}
              >
                {tech}
              </Link>
            ))}
          </div>
        ) : null}

        {/* authors */}
        <div className="flex flex-row flex-wrap gap-1 items-center">
          <b className="pr-2">Authors:</b>
          {codeBy.map((code) => (
            <KeyVal key={code} k="code" val={code} color="primary" />
          ))}
          {designBy.map((code) => (
            <KeyVal key={code} k="design" val={code} color="primary" />
          ))}
        </div>
      </div>

      {/* block warning */}
      {meta.block ? (
        <Popout type="warning" title={`${capitalize(design)} is a block, not a pattern`}>
          <p>
            A block is a basic shape on which other patterns are based. They are sometimes also
            called slopers, although purists will argue that a block and a sloper are different
            things.
          </p>
          <p>Blocks are typically not made as-is but rather serve as a basis for other patterns.</p>
        </Popout>
      ) : null}
    </Popout>
  )
}

/**
 * A component to handle input of a design name (a select)
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {object} [props.firstOption = false] - An optional first option to add to the select
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = 'design'] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {function} props.update - The onChange handler
 * @returns {JSX.Element}
 */
export const DesignInput = ({
  box = false,
  current,
  firstOption = false,
  help = false,
  id = 'design',
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  legend = false,
  buttons = false,
  update,
}) => (
  <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
    {buttons ? (
      <div className="flex flex-row flex-wrap items-center gap-1">
        {collection.map((design) => (
          <button
            key={design}
            onClick={() => update(design)}
            className="btn btn-primary btn-outline btn-xs p-1"
          >
            {capitalize(design)}
          </button>
        ))}
      </div>
    ) : (
      <select
        id={id}
        className="select w-full"
        onChange={(evt) => update(evt.target.value)}
        value={current}
      >
        {firstOption ? (
          typeof firstOption === 'string' ? (
            <option disabled={true}>{firstOption}</option>
          ) : (
            firstOption
          )
        ) : null}
        {collection.map((design) => (
          <option key={design} value={design}>
            {capitalize(design)}
          </option>
        ))}
      </select>
    )}
  </Fieldset>
)
