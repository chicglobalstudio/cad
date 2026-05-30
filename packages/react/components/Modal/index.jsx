import React, { useState, useEffect, useContext } from 'react'
import { ModalContext } from '@freesewing/react/context/Modal'
import { CloseIcon } from '@freesewing/react/components/Icon'

const slideClasses = {
  left: '-translate-x-full',
  right: 'translate-x-full',
  top: '-translate-y-full',
  bottom: 'translate-y-full',
}

/**
 * This component wraps modal content, making sure the layout is ok and handling transitions
 *
 * @component
 * @param {object} props - All component props
 * @param {JSX.Element} props.children - The component children, will be rendered inside the mini tip
 * @param {string} [props.flex = row] - Flexbox direction (row or col)
 * @param {string} [props.justify = center] - Flexbox justify value
 * @param {string} [props.items = center] - Flexbox items value
 * @param {string} [props.bg = neutral] - Background color (one of the DaisyUI named colors)
 * @param {string} [props.bgOpacity = 70] - Background opacity
 * @param {bool} [props.bare = false] - Set true to not handle layout within the wrapper
 * @param {bool} [keepOpenOnClick = false] - Set to true to prevent a click in the modal content from closing the modal
 * @param {string} [slideFrom = left] - Direction to slide in from on mobile
 * @param {bool} [fullWidth = false] - Set to true to not constrain the width
 * @param {bool} [wide = false] - Set to true to not set a wide max width
 * @returns {JSX.Element}
 */
export const ModalWrapper = ({
  children = null,
  flex = 'row',
  justify = 'center',
  items = 'center',
  bg = 'neutral',
  bgOpacity = '70',
  bare = false,
  keepOpenOnClick = false,
  slideFrom = 'left',
  fullWidth = false,
  wide = false,
}) => {
  const { clearModal } = useContext(ModalContext)
  const [animate, setAnimate] = useState('in')

  const close = (evt) => {
    // Only process the first event
    if (evt?.event) evt.event.stopPropagation()
    setAnimate('out')
    window.setTimeout(clearModal, 150)
  }

  useEffect(() => {
    // only turn off animation if it's animating in
    if (animate === 'in') setAnimate(false)
  }, [animate])

  // CSS classes for animation
  const animation = animate
    ? `lg:opacity-0 ${slideClasses[slideFrom]} lg:translate-x-0 lg:translate-y-0`
    : 'opacity-100 translate-none'

  const stopClick = (evt) => {
    /*
     * Do not keep modal open for links (with a href)
     * but do keep it open for buttons (like a new modal context)
     */
    if (!evt.target.attributes.href) evt.stopPropagation()
  }

  return (
    <div
      className={`fixed top-0 left-0 m-0 p-0 shadow w-full h-screen
        transform-all duration-150 ${animation}
        bg-${bg}/${bgOpacity} hover:cursor-pointer
        flex flex-${flex} justify-${justify} items-${items} lg:p-12 backdrop-blur-md`}
      onClick={close}
      style={{ zIndex: 250 }}
    >
      {bare ? (
        children
      ) : (
        <div
          onClick={keepOpenOnClick ? stopClick : null}
          className={`z-30 bg-base-100 p-4 lg:px-8 lg:rounded-lg lg:shadow-lg max-h-full overflow-auto hover:cursor-default ${
            fullWidth ? 'w-full' : ''
          } ${wide ? 'max-w-5xl w-full' : ''} `}
        >
          {children}
          <button
            className="fixed bottom-2 right-2 daisy-btn daisy-btn-neutral daisy-btn-circle lg:hidden"
            onClick={close}
          >
            <CloseIcon className="w-8 h-8" />
          </button>
        </div>
      )}
    </div>
  )
}
