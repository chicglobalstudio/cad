// Dependencies
import React from 'react'
import { defaultPrintSettings } from '../../lib/export/index.mjs'
import { tilerPlugin } from '../../lib/export/plugin-tiler.mjs'
import { get } from '@freesewing/utils'
import { bundlePatternTranslations, draft } from '../../lib/index.mjs'
import { linkClasses } from '@freesewing/utils'
// Components
import { PatternLayout } from '../PatternLayout.mjs'
import { MovablePattern } from '../MovablePattern.mjs'
import { DraftErrorHandler } from './DraftErrorHandler.mjs'
import { Popout } from '@freesewing/react/components/Popout'

export const LayoutView = (props) => {
  const { config, state, update, Design } = props
  const { settings } = state
  const defaultSettings = defaultPrintSettings(settings?.units)

  // Settings for the tiler plugin
  const pageSettings = {
    ...defaultSettings,
    ...get(state.ui, 'layout', {}),
  }

  /*
   * Now draft the pattern
   */
  const { pattern, failure, errors } = draft(Design, settings, [tilerPlugin(pageSettings)])

  /*
   * Create object holding strings for translation
   */
  const strings = bundlePatternTranslations(pattern.designConfig.data.id)

  const output = (
    <>
      <Popout type="warning" title="Workaround">
        There are known bugs that can cause a{' '}
        <a className={linkClasses} href="https://codeberg.org/freesewing/freesewing/issues/340">
          page crash when changing settings
        </a>{' '}
        and{' '}
        <a className={linkClasses} href="https://codeberg.org/freesewing/freesewing/issues/241">
          parts to snap back when moved
        </a>
        . The bugs can be avoided by performing these steps:
        <ol>
          <li>1. Move a pattern piece slightly. (It will snap back to its original location.)</li>
          <li>
            2. Press the <strong>Apply Layout</strong> button.
          </li>
        </ol>
        Apply this workaround once when you begin, whenever you generate a new pattern, and whenever
        the editor or layout is reset.
      </Popout>
      <DraftErrorHandler {...{ failure, errors }} />
      <MovablePattern
        {...{
          update,
          renderProps: pattern.getRenderProps(),
          immovable: ['pages'],
          strings: strings,
          state,
        }}
      />
    </>
  )

  return <PatternLayout {...{ update, Design, output, state, pattern, config }} />
}
