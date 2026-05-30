import React, { useState } from 'react'

/*
 * DaisyUI's accordion seems rather unreliable.
 * So instead, we handle this in React state
 */
const getProps = () => ({
  className: `p-0 rounded-lg bg-transparent hover:cursor-pointer
    w-full h-auto content-start text-left list-none`,
})

const getSubProps = () => ({
  className: `p-0 rounded-none bg-transparent w-full h-auto
  content-start text-left list-none`,
})

const components = {
  button: (props) => (
    <li role="button" {...props}>
      {props.children}
    </li>
  ),
  div: (props) => <div {...props}>{props.children}</div>,
}

export const BaseAccordion = ({
  items, // Items in the accordion
  act, // Allows one to preset the active (opened) entry
  propsGetter = getProps, // Method to get the relevant props
  component = 'button',
}) => {
  const [active, setActive] = useState(act)
  const Component = components[component]

  return (
    <>
      {items
        .filter((item) => item[0])
        .map((item, i) =>
          active === item[2] ? (
            <li key={i} {...propsGetter(true)}>
              <div className="flex flex-col w-full active:bg-transparent hover:bg-transparent p-0 m-0">
                <Component
                  onClick={setActive}
                  className="w-full bg-transparent border-0 hover:cursor-pointer active:bg-transparent"
                >
                  {item[0]}
                </Component>
                <div className="pl-4 p-2 flex flex-col flex-nowrap w-full">{item[1]}</div>
              </div>
            </li>
          ) : (
            <Component
              key={i}
              {...propsGetter(active === item[2])}
              onClick={() => setActive(item[2])}
            >
              {item[0]}
            </Component>
          )
        )}
    </>
  )
}

export const SubAccordion = (props) => <BaseAccordion {...props} propsGetter={getSubProps} />
export const Accordion = (props) => <BaseAccordion {...props} propsGetter={getProps} />
