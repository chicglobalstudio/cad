import React from 'react'
import { orderBy } from '@freesewing/utils'
import { ButtonFrame } from '@freesewing/react/components/Input'
import { Popout } from '@freesewing/react/components/Popout'
import { UndoIcon, LeftIcon } from '@freesewing/react/components/Icon'
import { HeaderMenu } from '../HeaderMenu.jsx'
import { H1 } from '@freesewing/react/components/Heading'
import { MiniTip } from '@freesewing/react/components/Mini'

import { getUndoStepData } from '../../lib/index.jsx'

/**
 * The undos view shows the undo history, and allows restoring any undo state
 *
 * @param (object) props - All the props
 * @param {object} designs - Object holding all designs
 * @param {object} update - ViewWrapper state update object
 */
export const UndosView = ({ Design, update, state, config }) => {
  const { settings = {} } = state // Guard against undefined settings
  const steps = orderBy(state._.undos, 'time', 'desc')

  return (
    <>
      <HeaderMenu {...{ update, Design, config, state }} />
      <div className="text-left mt-8 mb-24 px-4 max-w-xl mx-auto">
        <H1>Undo History</H1>
        <p className="mb-4">Time-travel through your recent pattern changes.</p>
        {steps.length < 1 ? (
          <Popout type="note">
            <h4>Your undo history is currently empty</h4>
            <p>When you make changes to your pattern, they will show up here.</p>
            <p>For example, you can click the button below to change the pattern rotation:</p>
            <button
              className="daisy-btn daisy-btn-primary capitalize"
              onClick={() => update.settings('ui.rotate', settings.ui?.rotate ? 0 : 1)}
            >
              Example: Rotate pattern
            </button>
            <p>As soon as you do, the change will show up here, and you can undo it.</p>
          </Popout>
        ) : (
          <>
            <MiniTip>
              Click on any change to undo all changes up to, and including, that change.
            </MiniTip>
            <div className="flex flex-col gap-2 mt-4">
              {steps.map((step, index) => (
                <UndoStep key={step.time} {...{ step, update, state, Design, index }} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export const UndoStepTimeAgo = ({ step }) => {
  if (!step.time) return null
  const secondsAgo = Math.floor((Date.now() - step.time) / 100) / 10
  const minutesAgo = Math.floor(secondsAgo / 60)
  const hoursAgo = Math.floor(minutesAgo / 60)

  return hoursAgo ? (
    <span>{hoursAgo} hours ago</span>
  ) : minutesAgo ? (
    <span>{minutesAgo} minutes ago</span>
  ) : (
    <span>{secondsAgo} seconds ago</span>
  )
}

export const UndoStep = ({ update, state, step, Design, compact = false, index = 0 }) => {
  const { settings = {} } = state // Guard against undefined settings
  /*
   * Ensure path is always an array
   */
  if (!Array.isArray(step.path)) step.path = step.path.split('.')

  /*
   * Figure this out once
   */
  const imperial = settings.units === 'imperial' ? true : false

  /*
   * Metadata can be ignored
   */
  if (step.name === 'settings' && step.path[1] === 'metadata') return null

  /*
   * Defer for anything else to this method
   */
  const data = getUndoStepData({ step, state, Design, imperial })

  if (data === false) return null //<pre>{JSON.stringify(step, null, 2)}</pre> //null
  if (data === null) return <p>Unsupported</p>

  if (compact)
    return (
      <ButtonFrame dense onClick={() => update.restore(index, state._)}>
        <div className="flex flex-row items-center align-start gap-2 w-full">
          <UndoIcon text={index} className="w-5 h-5 text-secondary" />
          {data.msg ? data.msg : data.title}
        </div>
      </ButtonFrame>
    )

  return (
    <>
      <ButtonFrame onClick={() => update.restore(index, state._)}>
        <div className="flex flex-col font-medium items-end w-full -mb-2">
          <div className="text-sm -mt-2 italic">
            <UndoStepTimeAgo step={step} />
          </div>
          <div className="flex flex-row items-center justify-start gap-2 w-full text-lg -mt-2">
            <span className="opacity-70 flex flex-row gap-1 items-center text-base">
              {data.menu}
            </span>
            <span>&raquo;</span>
            <span className="flex flex-row gap-2 items-center">{data.title}</span>
          </div>
          <div className="flex flex-row gap-1 items-center align-start w-full">
            {data.msg ? (
              data.msg
            ) : (
              <>
                <span className="">
                  {Array.isArray(data.newVal) ? data.newVal.join(', ') : data.newVal}
                </span>
                <LeftIcon className="w-4 h-4 text-secondary shrink-0" stroke={4} />
                <span className="line-through decoration-1 opacity-70">
                  {Array.isArray(data.oldVal) ? data.oldVal.join(', ') : data.oldVal}
                </span>
              </>
            )}
          </div>
        </div>
      </ButtonFrame>
    </>
  )
}
