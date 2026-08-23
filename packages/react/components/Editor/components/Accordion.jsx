import React, { useState } from 'react'

/*
 * We used to handle this in React state
 * But when porting our website to Vite, we changed this
 * and now use a pure HTML accordion.
 */

export const BaseAccordion = ({
  items, // Items in the accordion
  name = 'no-name', // The name to use to group details tags together
}) => (
  <>
    {items
      .filter((item) => item[0])
      .map((item, i) => {
        return (
          <details
            key={i}
            name={name}
            className=""
            onClick={(evt) => evt.stopImmediatePropagation()}
          >
            <summary className="flex flex-row w-full content-start p-2 hover:bg-base-300 rounded-lg hover:cursor-pointer">
              {item[0]}
            </summary>
            <div className="p-0 pl-4 -mt-2">{item[1]}</div>
          </details>
        )
      })}
  </>
)

export const SubAccordion = BaseAccordion
export const Accordion = BaseAccordion
