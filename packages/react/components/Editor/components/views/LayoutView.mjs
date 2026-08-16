// Dependencies
import React from 'react'
import { useDesignTranslation } from '../../../../hooks/useDesignTranslation/index.mjs'
import { defaultPrintSettings } from '../../lib/export/index.mjs'
import { tilerPlugin } from '../../lib/export/plugin-tiler.mjs'
import { get } from '@freesewing/utils'
import { draft, invertedStyle } from '../../lib/index.mjs'
// Components
import { PatternLayout } from '../PatternLayout.mjs'
import { MovablePattern } from '../MovablePattern.mjs'
import { DraftErrorHandler } from './DraftErrorHandler.mjs'

export const LayoutView = (props) => {
  const { config, state, update, Design } = props
  const { settings } = state
  const defaultSettings = defaultPrintSettings(settings?.units)

  /*
   * High contrast mode: black background, white lines.
   * Intended for use with projectors.
   */
  const inverted = settings?.inverted ? true : false

  // Settings for the tiler plugin
  const pageSettings = {
    ...defaultSettings,
    ...get(state.ui, 'layout', {}),
  }
  // High contrast patterns are projected, not printed, so tile pages edge-to-edge
  if (inverted) pageSettings.margin = 0

  /*
   * Now draft the pattern
   */
  const { pattern, failure, errors } = draft(Design, settings, [tilerPlugin(pageSettings)])

  /*
   * Create object holding strings for translation
   */
  const strings = useDesignTranslation(pattern.designConfig.data.id)

  const output = (
    <>
      <DraftErrorHandler {...{ failure, errors }} />
      <div
        className={inverted ? 'tw:w-full tw:h-full' : ''}
        style={inverted ? invertedStyle : undefined}
      >
        <MovablePattern
          {...{
            update,
            renderProps: pattern.getRenderProps(),
            immovable: ['pages'],
            strings: strings,
            state,
          }}
        />
      </div>
    </>
  )

  return <PatternLayout {...{ update, Design, output, state, pattern, config }} />
}
