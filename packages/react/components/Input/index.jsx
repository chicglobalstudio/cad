// Dependencies
import {
  capitalize,
  imageCdnUrl,
  imageStaticUrl,
  measurementAsMm,
  measurementAsUnits,
  distanceAsMm,
  validateEmail,
} from '@freesewing/utils'
import { collection } from '@freesewing/collection'
import { measurements as measurementsTranslations } from '@freesewing/i18n'
// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import React, { useState, useCallback, useContext, useRef } from 'react'
import { useDropzone } from 'react-dropzone'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { Link as WebLink } from '@freesewing/react/components/Link'
import { TrashIcon, ResetIcon, UploadIcon, HelpIcon } from '@freesewing/react/components/Icon'
import { isDegreeMeasurement } from '@freesewing/config'
import { Tabs, Tab } from '@freesewing/react/components/Tab'
import { Popout } from '@freesewing/react/components/Popout'
import Markdown from 'react-markdown'

/*
 * A helper component to render the help link in formcontrol
 *
 * @param {string|function| help - The help href of onClick method
 * @param {React.component} Link - An optional framework-specific link component
 */
const HelpLink = ({ help, Link = false }) => {
  if (!Link) Link = WebLink

  if (typeof help === 'function')
    return (
      <button onClick={help} title="Show help">
        <HelpIcon className="w-5 h-5 text-secondary hover:cursor-pointer" />
      </button>
    )

  if (typeof help === 'string')
    return (
      <Link href={help} target="_BLANK" rel="nofollow" title="Show help">
        <HelpIcon className="w-5 h-5" />
      </Link>
    )

  return null
}

/**
 * A component for a fieldset, which wraps form elements and providers labels.
 *
 * @component
 * @param {object} props - All component props
 * @param {React.Component} [props.Link = undefined] - A framework specific Link component for client-side routing
 * @param {boolean} [props.box = undefined] - Set this to true to render a boxed fieldset
 * @param {JSX.Element} props.children - The component children
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {string} [props.forId = ''] - Id of the HTML element we are wrapping
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @returns {JSX.Element}
 */
export const Fieldset = ({
  Link = false,
  box = false,
  children,
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  legend = false,
  forId = '',
  help = false,
}) => (
  <fieldset
    className={`daisy-fieldset w-full mt-2 ${box ? 'bg-base-200 border-base-300 rounded-box border p-4' : ''}`}
  >
    {legend ? (
      <legend className="daisy-fieldset-legend px-2 pb-1">
        {legend}
        <HelpLink {...{ help, Link }} />
      </legend>
    ) : null}
    <div className="flex flex-row justify-between px-2">
      {label ? (
        <label className="daisy-label" htmlFor={forId}>
          {label}
        </label>
      ) : null}
      {labelTR ? (
        <label className="daisy-label" htmlFor={forId}>
          {labelTR}
        </label>
      ) : null}
    </div>
    {children}
    <div className="flex flex-row justify-between px-2">
      {labelBL ? (
        <label className="daisy-label" htmlFor={forId}>
          {labelBL}
        </label>
      ) : null}
      {labelBR ? (
        <label className="daisy-label" htmlFor={forId}>
          {labelBR}
        </label>
      ) : null}
    </div>
  </fieldset>
)

/**
 * A component to wrap content in a button
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.active = false] - Set this to true to render the button as active/selected
 * @param {JSX.Element} props.children - The component children
 * @param {boolean} [props.dense = false] - Set this to render a more compact variant
 * @param {boolean} [props.noBg = false] - Set this to true to not use a background color in active state
 * @param {function} props.onClick - The button's onClick handler
 * @returns {JSX.Element}
 */
export const ButtonFrame = ({ active, children, dense, noBg, onClick }) => (
  <button
    className={`
    daisy-btn daisy-btn-ghost h-fit
    w-full ${dense ? 'mt-1 daisy-btn-sm font-light' : 'mt-2 py-4 h-auto content-start'}
    border-2 border-secondary text-left bg-secondary/20
    ${noBg ? 'hover:bg-transparent' : 'hover:bg-secondary/10'}
    hover:border-secondary hover:border-solid hover:border-2
    ${active ? 'border-solid' : 'border-dotted'}
    ${active && !noBg ? 'bg-secondary' : 'bg-transparent'}
    `}
    onClick={onClick}
  >
    {children}
  </button>
)

/**
 * A component to handle input of numbers
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.inputMode = 'decimal'] - The inputMode of the input
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {number} [props.max = 225] - The maximum value
 * @param {number} [props.min = 0] - The minimum value
 * @param {number} props.original - The original value, which detects whether it was changed
 * @param {string} props.placeholder - The placeholder text
 * @param {number} [props.step = 1] - The input step
 * @param {function} props.update - The onChange handler
 * @param {function} props.valid - A function that should return whether the value is valid or not
 * @returns {JSX.Element}
 */
export const NumberInput = ({
  box = false,
  current,
  help = false,
  inputMode = 'decimal',
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  id = '',
  legend = false,
  max = 225,
  min = 0,
  original,
  placeholder,
  step = 1,
  update,
  valid,
}) => (
  <Fieldset {...{ box, help, label, labelBL, labelBR, labelTR, legend }} forId={id}>
    <input
      id={id}
      type="text"
      inputMode={inputMode}
      placeholder={placeholder}
      value={current}
      onChange={(evt) => update(evt.target.value)}
      className={`daisy-input w-full daisy-input-bordered ${
        current === original
          ? 'daisy-input-secondary'
          : valid(current)
            ? 'daisy-input-success'
            : 'daisy-input-error'
      }`}
      {...{ max, min, step }}
    />
  </Fieldset>
)

/**
 * A component to handle input of strings (single-line text)
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {number} props.original - The original value, which detects whether it was changed
 * @param {string} props.placeholder - The placeholder text
 * @param {function} props.update - The onChange handler
 * @param {function} [props.valid = () => true] - A function that should return whether the value is valid or not
 * @returns {JSX.Element}
 */
export const StringInput = ({
  box = false,
  current,
  help = false,
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  id = '',
  legend = false,
  original,
  placeholder,
  update,
  valid = () => true,
}) => (
  <Fieldset {...{ box, help, label, labelBL, labelBR, labelTR, legend }} forId={id}>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      value={current}
      onChange={(evt) => update(evt.target.value)}
      className={`daisy-input w-full daisy-input-bordered text-current ${
        current === original
          ? 'daisy-input-secondary'
          : valid(current)
            ? 'daisy-input-success'
            : 'daisy-input-error'
      }`}
    />
  </Fieldset>
)

/**
 * A component to handle input of one-time codes
 *
 * @component
 * @param {object} props - All component props
 * @param {number} props.length - The length of the code
 * @param {function} props.onComplete - The function to call when input is complete
 * @returns {JSX.Element}
 */

export const OtpInput = ({ length = 4, onComplete, label = 'Confirmation Code', valid = null }) => {
  const [values, setValues] = useState(Array(length).fill(''))
  const inputs = useRef([])

  const focusBox = (i) => inputs.current[i]?.focus()

  const handleChange = (e, i) => {
    const char = e.target.value.replace(/\D/g, '').slice(-1)
    const next = [...values]
    next[i] = char
    setValues(next)
    if (char && i < length - 1) focusBox(i + 1)
    if (next.every(Boolean)) onComplete?.(next.join(''))
  }

  const handleKeyDown = (e, i) => {
    if (e.key === 'Backspace') {
      if (!values[i] && i > 0) {
        focusBox(i - 1)
        const next = [...values]
        next[i - 1] = ''
        setValues(next)
      }
    }
    if (e.key === 'ArrowLeft' && i > 0) focusBox(i - 1)
    if (e.key === 'ArrowRight' && i < length - 1) focusBox(i + 1)
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    const next = Array(length).fill('')
    ;[...text].forEach((char, j) => (next[j] = char))
    setValues(next)
    focusBox(Math.min(text.length, length - 1))
    if (text.length === length) onComplete?.(text)
  }

  return (
    <Fieldset {...{ label }} box={false}>
      <div className="flex gap-3 items-baseline">
        {values.map((val, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={val}
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            className={`daisy-input daisy-input-bordered w-14 h-16 text-center text-2xl font-medium
            ${valid === true ? 'daisy-input-success' : ''}
            ${valid === false ? 'daisy-input-error' : ''}
            `}
          />
        ))}
        {valid === true ? (
          <span role="img" className="h-16 display-block text-4xl">
            ✅
          </span>
        ) : null}
        {valid === false ? (
          <span role="img" className="h-16 display-block text-4xl">
            ⛔
          </span>
        ) : null}
      </div>
    </Fieldset>
  )
}

/**
 * A component to handle input of MFA codes. Essentially a NumberInput with some default props set.
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.id = 'mfa'] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.inputMode = 'numeric'] - The input mode of the input
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {string} [props.placeholder = 'MFA Code'] - The placeholder text
 * @param {function} props.update - The onChange handler
 * @param {function} props.valid - A function that should return whether the value is valid or not
 * @returns {JSX.Element}
 */
export const MfaInput = ({
  box = false,
  current,
  help = false,
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  id = 'mfa',
  inputMode = 'numeric',
  legend = false,
  placeholder = 'MFA Code',
  update,
  valid = (val) => val.length > 4,
}) => (
  <NumberInput
    {...{
      box,
      current,
      help,
      label,
      labelBL,
      labelBR,
      labelTR,
      id,
      inputMode,
      legend,
      placeholder,
      update,
      valid,
    }}
  />
)

/**
 * A component to handle input of passwords
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.id = 'password'] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {string} [placeholder = '¯\\_(ツ)_/¯' - The placeholder text
 * @param {function} props.update - The onChange handler
 * @param {function} [props.valid = () => true] - A function that should return whether the value is valid or not
 * @param {function} [props.onKeyDown = false] - An optional handler to capture keypresses (like enter)
 * @returns {JSX.Element}
 */
export const PasswordInput = ({
  box = false,
  current,
  help = false,
  label = false,
  labelBL = false,
  labelTR = false,
  id = 'password',
  legend = false,
  placeholder = '¯\\_(ツ)_/¯',
  update,
  valid = () => true,
  onKeyDown = false,
}) => {
  const [reveal, setReveal] = useState(false)

  const extraProps = onKeyDown ? { onKeyDown } : {}

  return (
    <Fieldset
      {...{ help, label, labelBL, labelTR, legend, box }}
      forId={id}
      labelBL={labelBL || ' '}
      labelBR={
        <button
          className="btn btn-primary btn-ghost btn-xs -mt-2 hover:cursor-pointer"
          onClick={() => setReveal(!reveal)}
        >
          {reveal ? 'Hide Password' : 'Reveal Password'}
        </button>
      }
    >
      <input
        id={id}
        type={reveal ? 'text' : 'password'}
        placeholder={placeholder}
        value={current}
        onChange={(evt) => update(evt.target.value)}
        className={`daisy-input w-full daisy-input-bordered ${
          valid(current) ? 'input-success' : 'input-error'
        }`}
        {...extraProps}
      />
    </Fieldset>
  )
}

/**
 * A component to handle input of email addresses
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {number} [props.original = ''] - The original value, which detects whether it was changed
 * @param {string} [props.placeholder = 'Email Address'] - The placeholder text
 * @param {function} props.update - The onChange handler
 * @param {function} [props.valid = @freesewing/utils.validateEmail] - A function that should return whether the value is valid or not
 * @returns {JSX.Element}
 */
export const EmailInput = ({
  box = false,
  current,
  help = false,
  id = 'email',
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  legend = false,
  original = '',
  update,
  placeholder = 'Email Address',
  valid = validateEmail,
}) => (
  <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
    <input
      id={id}
      type="email"
      placeholder={placeholder}
      value={current}
      onChange={(evt) => update(evt.target.value)}
      className={`daisy-input w-full daisy-input-bordered ${
        current === original
          ? 'daisy-input-secondary'
          : valid(current)
            ? 'daisy-input-success'
            : 'daisy-input-error'
      }`}
    />
  </Fieldset>
)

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
      <div className="flex flex-row flex-wrap items-center gap-0.5">
        {collection.map((design) => (
          <button
            key={design}
            onClick={() => update(design)}
            className="daisy-btn daisy-btn-secondary daisy-btn-outline daisy-btn-xs p-1"
          >
            {capitalize(design)}
          </button>
        ))}
      </div>
    ) : (
      <select
        id={id}
        className="daisy-select w-full"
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

/**
 * A component to handle input of an image
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.active = false] - Set this to true to automatically upload the image
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = 'image'] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.imgType = 'showcase'] - The type of image. One of 'showcase' or 'blog'
 * @param {string} props.imgSlug - The slug of the image, which is the foldername holding the blog or showcase post
 * @param {string} props.imgSubid - Set this id to upload non-main images, should be unique per post (1,2,3,...)
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {number} props.original - The original value, which allows a reset
 * @param {function} props.update - The onChange handler
 * @returns {JSX.Element}
 */
export const ImageInput = ({
  active = false,
  box = false,
  current,
  help = false,
  id = 'image',
  imgSlug,
  imgSubid,
  imgType = 'showcase',
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  legend = false,
  update,
  original,
}) => {
  const backend = useBackend()
  const { setLoadingStatus } = useContext(LoadingStatusContext)
  const [uploadedId, setUploadedId] = useState(false)

  const upload = async (img) => {
    setLoadingStatus([true, 'uploadingImage'])
    const data = {
      type: imgType,
      subId: imgSubid,
      slug: imgSlug,
      img: img,
    }
    const [status, body] = await backend.uploadImage(data)
    setLoadingStatus([true, 'allDone', true, true])
    if (status === 200 && body.result === 'success') {
      update(body.imgId)
      setUploadedId(body.imgId)
    } else setLoadingStatus([true, 'backendError', true, false])
  }

  const onDrop = useCallback(
    (acceptedFiles) => {
      const reader = new FileReader()
      reader.onload = async () => {
        if (active) upload(reader.result)
        else update(reader.result)
      }
      acceptedFiles.forEach((file) => reader.readAsDataURL(file))
    },
    [current]
  )

  const { getRootProps, getInputProps } = useDropzone({ onDrop })

  if (current)
    return (
      <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
        <div
          className="bg-base-100 w-full h-36 mb-2 mx-auto flex flex-col items-center text-center justify-center"
          style={{
            backgroundImage: `url(${
              uploadedId ? imageStaticUrl({ type: imgType, id: uploadedId }) : current
            })`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '50%',
          }}
        >
          <button
            className="daisy-btn daisy-btn-neutral daisy-btn-circle opacity-50 hover:opacity-100"
            onClick={() => update(original)}
          >
            <ResetIcon />
          </button>
        </div>
      </Fieldset>
    )

  return (
    <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
      <div
        {...getRootProps()}
        className={`
        flex rounded-lg w-full flex-col items-center justify-center
        lg:p-6 lg:border-4 lg:border-secondary lg:border-dashed
      `}
      >
        <input {...getInputProps()} />
        <p className="hidden lg:block p-0 m-0">Drag and drop and image here</p>
        <p className="hidden lg:block p-0 my-2">or</p>
        <button className={`daisy-btn daisy-btn-secondary daisy-btn-outline mt-4 px-8`}>
          Select an image to use
        </button>
      </div>
    </Fieldset>
  )
}

/**
 * A component to handle input of an image and upload it (active)
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = 'image'] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.imgType = 'showcase'] - The type of image. One of 'showcase' or 'blog'
 * @param {string} props.imgSlug - The slug of the image, which is the foldername holding the blog or showcase post
 * @param {string} props.imgSubid - Set this id to upload non-main images, should be unique per post (1,2,3,...)
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {number} props.original - The original value, which allows a reset
 * @param {function} props.update - The onChange handler
 * @returns {JSX.Element}
 */
export const ActiveImageInput = (props) => <ImageInput {...props} active={true} />

/**
 * A component to handle input of an image and not upload it (inactive)
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = 'image'] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.imgType = 'showcase'] - The type of image. One of 'showcase' or 'blog'
 * @param {string} props.imgSlug - The slug of the image, which is the foldername holding the blog or showcase post
 * @param {string} props.imgSubid - Set this id to upload non-main images, should be unique per post (1,2,3,...)
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {number} props.original - The original value, which allows a reset
 * @param {function} props.update - The onChange handler
 * @returns {JSX.Element}
 */
export const PassiveImageInput = (props) => <ImageInput {...props} active={false} />

/**
 * A component to handle input of list of items to pick from
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {array} props.list - An array of { val, label, desc } objects to populate the list
 * @param {function} props.update - The onChange handler
 * @returns {JSX.Element}
 */
export const ListInput = ({
  box = false,
  current,
  help = false,
  id = '',
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  legend = false,
  list,
  update,
}) => (
  <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
    {list.map((item, i) => (
      <ButtonFrame key={i} active={item.val === current} onClick={() => update(item.val)}>
        <div className="w-full flex flex-col gap-2">
          <div className="w-full text-lg leading-5">{item.label}</div>
          {item.desc ? (
            <div className="w-full text-normal font-normal normal-case pt-1 leading-5">
              {item.desc}
            </div>
          ) : null}
        </div>
      </ButtonFrame>
    ))}
  </Fieldset>
)

/**
 * A component to handle input of markdown content
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The (top-left) label
 * @param {string} [props.labelBL = 'This field supports markdown'] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {function} props.update - The onChange handler
 * @param {string} [props.placeholder = ''] - The placeholder text
 * @returns {JSX.Element}
 */
export const MarkdownInput = ({
  box = false,
  current,
  previewCurrent = false,
  help = false,
  id = '',
  label = false,
  labelBL = 'This field supports markdown',
  labelBR = false,
  labelTR = false,
  legend = false,
  update,
  placeholder = '',
  markdownOptions = {},
}) => (
  <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
    <Tabs tabs={['edit', 'preview']}>
      <Tab key="edit">
        <div className="flex flex-row items-center mt-2">
          <textarea
            id={id}
            rows="5"
            className="daisy-textarea daisy-textarea-bordered daisy-textarea-lg w-full"
            value={current}
            placeholder={placeholder}
            onChange={(evt) => update(evt.target.value)}
          />
        </div>
      </Tab>
      <Tab key="preview">
        <div className="mdx markdown">
          <Markdown {...markdownOptions}>{previewCurrent || current}</Markdown>
        </div>
      </Tab>
    </Tabs>
  </Fieldset>
)

/**
 * A component to handle input of markdown content
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {boolean} [props.imperial = false] - Set this to true to render imperial units
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {string} props.m - The measurement ID (name)
 * @param {function} props.update - The onChange handler
 * @param {number} props.original - The original value, which allows a reset
 * @param {string} [props.placeholder = ''] - The placeholder text
 * @returns {JSX.Element}
 */
export const MeasurementInput = ({
  box = false,
  help = false,
  id = '',
  imperial = false,
  labelBR = false,
  labelTR = false,
  legend = false,
  m,
  update,
  original,
  placeholder = '',
}) => {
  const isDegree = isDegreeMeasurement(m)
  const units = imperial ? 'imperial' : 'metric'

  const [localVal, setLocalVal] = useState(
    typeof original === 'undefined'
      ? original
      : isDegree
        ? Number(original)
        : measurementAsUnits(original, units)
  )
  const [validatedVal, setValidatedVal] = useState(measurementAsUnits(original, units))
  const [valid, setValid] = useState(null)

  // Update onChange
  const localUpdate = (newVal) => {
    setLocalVal(newVal)
    const parsedVal = isDegree ? Number(newVal) : distanceAsMm(newVal, imperial)
    if (parsedVal) {
      update(m, isDegree ? parsedVal : measurementAsMm(parsedVal, units))
      setValid(true)
      setValidatedVal(parsedVal)
    } else if (newVal === undefined) {
      update(m, '__UNSET__')
    } else setValid(false)
  }

  // Clear value
  const clearValue = () => {
    localUpdate(undefined)
    setLocalVal('')
  }

  if (!m) return null

  // Various visual indicators for validating the input
  let inputClasses = 'daisy-input-secondary'
  let bottomLeftLabel = null
  if (valid === true) {
    inputClasses = 'daisy-input-success outline-success'
    const val = `${validatedVal}${isDegree ? '°' : imperial ? '"' : 'cm'}`
    bottomLeftLabel = <span className="font-medium text-base text-success -mt-2 block">{val}</span>
  } else if (valid === false) {
    inputClasses = 'daisy-input-error'
    bottomLeftLabel = (
      <span className="font-medium text-error text-base -mt-2 block">¯\_(ツ)_/¯</span>
    )
  }

  /*
   * I'm on the fence here about using a text input rather than number
   * Obviously, number is the more correct option, but when the user enter
   * text, it won't fire an onChange event and thus they can enter text and it
   * will not be marked as invalid input.
   * See: https://github.com/facebook/react/issues/16554
   */
  return (
    <Fieldset
      {...{ box, help, labelTR, labelBR, legend }}
      forId={id}
      legend={measurementsTranslations[m] + (isDegree ? ' (°)' : '')}
      labelBL={bottomLeftLabel}
    >
      <label
        className={`daisy-input flex items-center gap-2 border ${inputClasses} mb-1 outline outline-base-300 bg-transparent outline-2 outline-offset-2 w-full`}
      >
        <input
          id={id}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder={placeholder}
          value={localVal}
          onChange={(evt) => localUpdate(evt.target.value)}
          className={`border-0 grow-2 w-full`}
        />
        {isDegree ? '°' : imperial ? 'inch' : 'cm'}
        <label>
          <button className="text-warning hover:text-error" onClick={clearValue}>
            <TrashIcon className="w-5 h-5 -mb-1" />
          </button>
        </label>
      </label>
    </Fieldset>
  )
}

/**
 * A component to handle input of file (upload)
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {number} [props.dropzoneConfig = {}] - The configuration for react-dropzone
 * @param {string|function} [props.props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {function} props.update - The onChange handler
 * @param {number} props.original - The original value, which allows a reset
 * @returns {JSX.Element}
 */
export const FileInput = ({
  box = false,
  current,
  dropzoneConfig = {},
  help = false,
  id = '',
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  legend = false,
  update,
  original,
}) => {
  /*
   * Ondrop handler
   */
  const onDrop = useCallback(
    (acceptedFiles) => {
      const reader = new FileReader()
      reader.onload = async () => update(reader.result)
      acceptedFiles.forEach((file) => reader.readAsDataURL(file))
    },
    [update]
  )

  /*
   * Dropzone hook
   */
  const { getRootProps, getInputProps } = useDropzone({ onDrop, ...dropzoneConfig })

  /*
   * If we have a current file, return this
   */
  if (current)
    return (
      <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
        <div className="bg-base-100 w-full h-36 mb-2 mx-auto flex flex-col items-center text-center justify-center">
          <button
            className="daisy-btn daisy-btn-neutral daisy-btn-circle opacity-50 hover:opacity-100"
            onClick={() => update(original)}
          >
            <ResetIcon />
          </button>
        </div>
      </Fieldset>
    )

  /*
   * Return upload form
   */
  return (
    <Fieldset {...{ box, help, label, labelTR, labelBL, labelBR, legend }} forId={id}>
      <div
        {...getRootProps()}
        className={`
        flex rounded-lg w-full flex-col items-center justify-center
        sm:p-6 sm:border-4 sm:border-secondary sm:border-dashed
      `}
      >
        <input {...getInputProps()} />
        <p className="hidden lg:block p-0 m-0">Drag and drop your file here</p>
        <button className={`daisy-btn daisy-btn-secondary daisy-btn-outline mt-4 px-8`}>
          Browse...
        </button>
      </div>
    </Fieldset>
  )
}

/**
 * A component to handle input of booleans (yes/no or on/off)
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {boolean} [props.disabled = false] - Set this to true to render a disabled input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {array} [props.labels = ['Yes', 'No'] - An array of labels for the values
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {array} [props.list = [true, false] - An array of values to choose between
 * @param {function} props.update - The onChange handler
 * @param {any} [props.on = true] - The value that should show the toggle in the 'on' state
 * @returns {JSX.Element}
 */
export const ToggleInput = ({
  box = false,
  current,
  disabled = false,
  help = false,
  id = '',
  label = false,
  labelBL = false,
  labelBR = false,
  labelTR = false,
  labels = ['Yes', 'No'],
  legend = false,
  list = [true, false],
  update,
  on = true,
}) => (
  <Fieldset {...{ box, help, labelTR, labelBL, labelBR, legend }} forId={id}>
    <label className="daisy-label">
      <input
        id={id}
        disabled={disabled}
        type="checkbox"
        value={current}
        onChange={() => update(list.indexOf(current) === 0 ? list[1] : list[0])}
        className="daisy-toggle my-3 daisy-toggle-primary"
        checked={list.indexOf(current) === 0 ? true : false}
      />
      {label
        ? `${label} (${current === on ? labels[0] : labels[1]})`
        : `${current === on ? labels[0] : labels[1]}`}
    </label>
  </Fieldset>
)

/**
 * A component to handle input of FreeSewing user IDs
 *
 * @component
 * @param {object} props - All component props
 * @param {boolean} [props.box = false] - Set this to true to render a boxed fieldset
 * @param {number} props.current - The current value, to manage the state of this input
 * @param {boolean} [props.disabled = false] - Set this to true to render a disabled input
 * @param {string|function} [props.help = false] - An optional URL/method to link/show help or docs
 * @param {string} [props.id = ''] - Id of the HTML element to link the fieldset labels
 * @param {string} [props.label = false] - The label
 * @param {string} [props.labelBL = false] - The bottom-left) label
 * @param {string} [props.labelBR = false] - The bottom-right) label
 * @param {string} [props.labelTR = false] - The top-right label
 * @param {array} [props.labels = ['Yes', 'No'] - An array of labels for the values
 * @param {string} [props.legend = false] - The fieldset legend
 * @param {array} [props.list = [true, false] - An array of values to choose between
 * @param {function} props.update - The onChange handler
 * @param {any} [props.on = true] - The value that should show the toggle in the 'on' state
 * @returns {JSX.Element}
 */
export const UserInput = ({
  box = false,
  current,
  disabled = false,
  help = false,
  id = '',
  label = false,
  labelBL = 'Enter a (part of a ) username or ID',
  labelBR = false,
  labelTR = false,
  labels = ['Yes', 'No'],
  legend = false,
  list = [true, false],
  update,
  placeholder = 'Username or ID',
  on = true,
  original = '',
  valid = () => true,
}) => {
  const [userInfo, setUserInfo] = useState({})
  const [notUsers, setNotUsers] = useState({})
  const [suggestions, setSuggestions] = useState(false)
  const [user, setUser] = useState(false)
  const backend = useBackend()

  const storeUser = (uid, name, ihash) => {
    const newUserInfo = { ...userInfo }
    newUserInfo[uid] = { name, ihash }
    setUserInfo(newUserInfo)
  }

  const addNotUser = (uid) => {
    const newNotUsers = { ...notUsers }
    newNotUsers[uid] = true
    setNotUsers(newNotUsers)
  }

  const confirmUser = (uid) => {
    if (suggestions[uid]) {
      setUser({ ...suggestions[uid], uid })
      update(uid)
      setSuggestions(false)
    }
  }

  const removeUser = () => {
    setUser(false)
    update('')
    setSuggestions(false)
  }

  const handleUpdate = async (evt) => {
    const uid = evt.target.value
    update(uid)
    if (uid) {
      let users
      try {
        users = await backend.findUserProfiles(uid)
        if (users[0] === 200 && users[1]?.profiles && Object.keys(users[1].profiles).length > 0) {
          setSuggestions(users[1].profiles)
        }
      } catch (err) {
        console.log(err)
      }
    }
  }

  if (suggestions)
    labelBL = (
      <>
        Did you mean:
        <ul>
          {Object.entries(suggestions).map(([id, user]) => (
            <li key={id}>
              <SuggestedUser
                id={id}
                q={current}
                username={user.username}
                avatar={user.avatar}
                confirmUser={confirmUser}
              />
            </li>
          ))}
        </ul>
      </>
    )

  return (
    <div className="flex flex-row flex-wrap items-center gap-4">
      {user ? (
        <button
          className="flex flex-row items-center gap-2 mt-2 hover:cursor-pointer bg-transparent hover:bg-error/20 rounded-lg p-2"
          onClick={removeUser}
        >
          <SuggestedUserInner {...user} id={user.uid} />
        </button>
      ) : (
        <Fieldset {...{ box, help, label, labelBL, labelBR, labelTR, legend }} forId={id}>
          <input
            id={id}
            type="text"
            placeholder={placeholder}
            value={current}
            onChange={handleUpdate}
            className={`daisy-input w-full daisy-input-bordered text-current ${
              current === original
                ? 'daisy-input-secondary'
                : valid(current)
                  ? 'daisy-input-success'
                  : 'daisy-input-error'
            }`}
          />
        </Fieldset>
      )}
    </div>
  )
}

const SuggestedUser = ({ id, username, avatar, q, confirmUser }) => {
  return (
    <button
      className="flex flex-row items-center gap-2 mt-1 hover:cursor-pointer bg-transparent hover:bg-secondary/20 rounded-lg p-1"
      onClick={() => confirmUser(id)}
    >
      <SuggestedUserInner {...{ id, username, avatar, q }} />
    </button>
  )
}

const SuggestedUserInner = ({ id, username, avatar, q }) => (
  <>
    <object
      data={imageStaticUrl({ type: 'user', id: `uid-${avatar}` })}
      type="image/jpeg"
      className="shadow rounded-full w-10 h-10 bg-base-300"
    >
      <img
        src="https://freesewing.eu/img/logo.svg"
        className="shadow rounded-full w-10 h-10 bg-base-300 p-1"
      />
    </object>
    <span className="text-base font-bold">
      {q ? <Highlight string={username} q={q} /> : username}
    </span>
    <span className="text-base">#{q ? <Highlight string={id} q={q} /> : id}</span>
  </>
)

const Highlight = ({ string, q }) => {
  const s = `${string}`.toLowerCase()
  q = `${q}`.toLowerCase()
  if (!s.includes(q)) return string

  const start = s.indexOf(q)
  const end = start + q.length

  return (
    <span>
      {string.slice(0, start)}
      <mark>{string.slice(start, end)}</mark>
      {string.slice(end)}
    </span>
  )
}
