/*
 * This used to be LogView.jsx which is the more logical name.
 * However, for reasons I cannot wrap my head around, it causes a dynamic import error
 * yet somehow, renaming this file to TheLogView.jsx resolves the matter.
 *
 * If this happens again, we'll need to dig a little deeper. But as I am writing this
 * mid-air on a plane without internet access, I don't want to waste more time on it.
 * So I am giving it this new name and moving on.
 */
// Dependencies
import { draft } from '../../lib/index.jsx'
// Hooks
import React from 'react'
// Components
import { H1, H3 } from '@freesewing/react/components/Heading'
import { MobileMenu } from '../MobileMenu.jsx'
import { Tabs, Tab } from '@freesewing/react/components/Tab'
import { LogEntry } from './LogEntry.jsx'

// The log levels
const levels = ['error', 'warn', 'info', 'debug']

/**
 * This is the log view, it shows the pattern logs
 *
 * @param {Object} props - All the props
 * @param {Function} props.config - The editor configuration
 * @param {Object} props.state - The editor state object
 * @param {Object} props.update - Helper object for updating the editor state
 */
export const LogView = (props) => {
  const { state, config, update } = props
  const { settings = {} } = state // Guard against undefined settings
  const { pattern } = draft(props.Design, settings)

  return (
    <>
      <MobileMenu state={state} {...{ config, update }} />
      <div className="m-auto mt-8 max-w-7xl px-4 mb-16">
        <H1>Pattern Logs</H1>
        <Tabs tabs="Set 0 Logs, Pattern Logs">
          <Tab tabId="Set 0 Logs">
            {levels.map((level) => (
              <div key={level}>
                {pattern.setStores[0].logs[level].length > 0 ? (
                  <>
                    <H3>{level}</H3>
                    {pattern.setStores[0].logs[level].map((line, i) => (
                      <LogEntry key={i} logEntry={line} />
                    ))}
                  </>
                ) : null}
              </div>
            ))}
          </Tab>
          <Tab tabId="Pattern Logs">
            {levels.map((level) => (
              <div key={level}>
                {pattern.store.logs[level].length > 0 ? (
                  <>
                    <H3>{level}</H3>
                    {pattern.store.logs[level].map((line, i) => (
                      <LogEntry key={i} logEntry={line} />
                    ))}
                  </>
                ) : null}
              </div>
            ))}
          </Tab>
        </Tabs>
      </div>
    </>
  )
}
