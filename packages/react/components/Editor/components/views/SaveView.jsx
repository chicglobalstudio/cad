// Dependencies
import { dump as dumpYaml } from 'js-yaml'
import { capitalize, shortDate, notEmpty } from '@freesewing/utils'
import { linkClasses } from '@freesewing/utils'
// Hooks
import React, { useState } from 'react'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { RoleBlock } from '@freesewing/react/components/Role'
import { Popout } from '@freesewing/react/components/Popout'
import { StringInput } from '@freesewing/react/components/Input'
import { MarkdownInput } from '@freesewing/react/components/Markdown'
import { SaveAsIcon, SaveIcon } from '@freesewing/react/components/Icon'
import { H1 } from '@freesewing/react/components/Heading'
import { Link, SuccessLink } from '@freesewing/react/components/Link'
import { MobileMenu } from '../MobileMenu.jsx'

/**
 * This is the save view, it allows you to save your pattern to a FreeSewing account
 *
 * @param {Object} props - All the props
 * @param {Function} props.config - The editor configuration
 * @param {Object} props.state - The editor state object
 * @param {Object} props.update - Helper object for updating the editor state
 */
export const SaveView = ({ config, state, update }) => {
  const { settings = {} } = state // Guard against undefined settings
  // Hooks
  const backend = useBackend()

  // State
  const [name, setName] = useState(`${capitalize(state.design)} / ${shortDate()}`)
  const [withNotes, setWithNotes] = useState(false)
  const [notes, setNotes] = useState('')
  const [savedId, setSavedId] = useState()
  const [saveAs] = useState(false) // FIXME

  const addSettingsToNotes = () => {
    setNotes(notes + '\n\n#### Settings\n\n```yaml\n' + dumpYaml(settings) + '\n````')
  }

  const saveAsNewPattern = async () => {
    const loadingId = 'savePatternAs'
    update.startLoading(loadingId)
    const patternData = {
      design: state.design,
      name,
      public: false,
      settings,
      data: {},
    }
    if (withNotes) patternData.notes = notes
    const result = await backend.createPattern(patternData)
    if (result[0] === 201 && result[1].pattern.uuid) {
      const uuid = result[1].pattern.uuid
      update.stopLoading(loadingId)
      update.view('draft')
      update.pid(uuid)
      update.notifySuccess(
        <span>
          {' '}
          Pattern saved as:{' '}
          <SuccessLink href={`/account/data/patterns/pattern?uuid=${uuid}`}>{uuid}</SuccessLink>
        </span>,
        uuid
      )
    } else update.notifyFailure('oops', loadingId)
  }

  const savePattern = async () => {
    const loadingId = 'savePattern'
    update.startLoading(loadingId)
    const patternData = {
      design: state.design,
      settings,
      name,
      public: false,
      data: {},
    }
    const result = await backend.updatePattern(saveAs.pattern, patternData)
    if (result.success) {
      update.stopLoading(loadingId)
      setSavedId(saveAs.pattern)
      update.notifySuccess('Pattern saved', loadingId)
    }
  }

  return (
    <>
      <MobileMenu state={state} {...{ config, update }} />
      <div className="m-auto mt-8 max-w-7xl px-4">
        {saveAs && saveAs.pattern ? (
          <>
            <h2>Save Pattern</h2>
            <RoleBlock role="user">
              {savedId && (
                <Popout type="link">
                  <h5>Pattern Saved</h5>
                  See:{' '}
                  <Link href={`/account/patterns/${savedId}`}>/account/patterns/{savedId}</Link>
                </Popout>
              )}
              <button
                className={`flex flex-row items-center gap-2 btn btn-primary btn-lg w-full mt-2 my-8`}
                onClick={savePattern}
              >
                <SaveIcon className="h-8 w-8" />
                Save Pattern #{saveAs.pattern}
              </button>
            </RoleBlock>
          </>
        ) : null}
        <H1>Save As New Pattern</H1>
        <RoleBlock role="user">
          <div className="mb-4">
            <StringInput
              label="Pattern title"
              current={name}
              update={setName}
              valid={notEmpty}
              labelBR={
                <>
                  {withNotes ? (
                    <div className="flex flex-row items-center gap-4">
                      <button
                        className={`font-bold ${linkClasses}`}
                        onClick={() => setWithNotes(false)}
                      >
                        Hide notes
                      </button>
                      <button className={`font-bold ${linkClasses}`} onClick={addSettingsToNotes}>
                        Add settings to notes
                      </button>
                    </div>
                  ) : (
                    <button
                      className={`font-bold ${linkClasses}`}
                      onClick={() => setWithNotes(true)}
                    >
                      Add notes
                    </button>
                  )}
                </>
              }
            />
            {withNotes ? (
              <MarkdownInput label="Pattern notes" current={notes} update={setNotes} />
            ) : null}
            <div className="flex flex-row gap-2 mt-8">
              <button
                className={`btn btn-primary lg:btn-lg btn-outline`}
                onClick={update.viewBack}
                title="Cancel"
              >
                <span>Cancel</span>
              </button>
              <button
                className={`flex flex-row items-center justify-between btn btn-primary lg:btn-lg grow`}
                onClick={saveAsNewPattern}
                title="Save as new pattern"
              >
                <SaveAsIcon className="w-8 h-8" />
                <span>Save as new pattern</span>
              </button>
            </div>
            <p className="text-sm text-right">
              To access your saved patterns, go to:
              <b>
                {' '}
                <Link href="/account/data/patterns/">/account/data/patterns</Link>
              </b>
            </p>
          </div>
        </RoleBlock>
      </div>
    </>
  )
}
