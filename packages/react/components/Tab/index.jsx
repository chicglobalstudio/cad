import React, { useState, useContext } from 'react'
import { ModalContext } from '@freesewing/react/context/Modal'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { KioskIcon } from '@freesewing/react/components/Icon'

/**
 * A component to render Tabs, typically used for dev examples.
 *
 * Note that children MUST be at least two Tab components.
 *
 * @component
 * @param {object} props - All component props
 * @param {string} props.tabs - The list of tabs
 * @param {number} [props.active = 0] - The index of the active tab
 * @param {JSX.Element} props.children - The component children, will be rendered if props.js is not set
 * @param {bool} [props.withModal = false] - Set to true to load tab content in a modal window when kiosk icon is clicked
 * @returns {JSX.Element}
 */
export const Tabs = ({ tabs = '', active = 0, children, withModal = false }) => {
  const { setModal } = useContext(ModalContext)

  // Keep active tab in state
  const [activeTab, setActiveTab] = useState(active)

  /*
   * Parse tab list
   * Comma-seperated tabs passed as a string are how it works in MDX
   */
  const tablist = Array.isArray(tabs) ? tabs : tabs.split(',').map((tab) => tab.trim())

  if (!tablist) return null

  // Pass down activeTab and tabId for conditional rendering
  const childrenWithTabSetter = children.map((child, tabId) =>
    React.cloneElement(child, { activeTab, tabId, key: tabId })
  )

  return (
    <div className="border border-base-300 rounded-lg pt-2">
      <div className="daisy-tabs daisy-tabs-border" role="tablist">
        {tablist.map((title, tabId) => {
          const btnClasses = `text-lg font-bold capitalize daisy-tab h-auto grow py-1 ${
            activeTab === tabId ? 'daisy-tab-active' : ''
          } border-b-2 border-solid border-x-0 border-t-0 bg-transparent`

          return withModal && activeTab === tabId ? (
            <button
              key={tabId}
              role="tab"
              className={btnClasses}
              onClick={() =>
                setModal(
                  <ModalWrapper
                    flex="col"
                    justify="top lg:justify-center"
                    slideFrom="right"
                    fullWidth
                  >
                    {childrenWithTabSetter}
                  </ModalWrapper>
                )
              }
            >
              <span className="pr-2">{title}</span>
              <KioskIcon className="w-6 h-6 hover:text-secondary" />
            </button>
          ) : (
            <button key={tabId} className={btnClasses} onClick={() => setActiveTab(tabId)}>
              {title}
            </button>
          )
        })}
      </div>
      <div className="p-4 pb-2">{childrenWithTabSetter}</div>
    </div>
  )
}

/**
 * A component to render an individual Tab inside Tabs.
 *
 * You should not use this component directly, or pass any props to it apart from children.
 * Instead, use them as direct children in the Tabs component.
 *
 * @component
 * @param {object} props - All component props
 * @param {number} props.activeTab - The id/index of the active tab (do not set this manually)
 * @param {number} props.tabId - The id/index of this tab (do not set this manually)
 * @param {JSX.Element} props.children - The component children, will be rendered if props.js is not set
 * @returns {JSX.Element}
 */
export const Tab = ({ children, tabId, activeTab }) => (activeTab === tabId ? children : null)
