// Dependencies
import { siteTree } from 'lib/sitetree.mjs'
// Hooks
import { useState } from 'react'
// Components
import { RightIcon, LeftIcon } from '@freesewing/react/components/Icon'
import { MainDesktopMenu } from 'components/Navigation'

export const Sidebar = ({ page, role }) => {
  const [dense, setDense] = useState(false)

  return (
    <div
      className={`hidden lg:block lg:w-64 2xl:w-96 xl:w-64 min-h-screen pt-4
      shrink-0 grow-0 self-stretch
      transition-all
      ${dense ? 'lg:-ml-[13rem] 2xl:-ml-[21rem]' : 'ml-0'}`}
    >
      <aside>
        <div className="flex flex-col items-center w-full">
          <button
            onClick={() => setDense(!dense)}
            label="Navigation"
            className="flex flex-row justify-between uppercase font-think text-sm text-secondary hover:bg-accent hover:text-accent-content w-full px-4 py-2 items-center rounded-r-lg"
          >
            Navigation
            <div className="w-12 -mr-4 text-center flex items-center justify-center">
              {dense ? <RightIcon stroke={4} /> : <LeftIcon stroke={4} />}
            </div>
          </button>
          {/* We show only some top-level keys here */}
          <MainDesktopMenu
            current={page}
            dense={dense}
            role={role}
            tree={{
              blog: siteTree.blog,
              designs: siteTree.designs,
              docs: siteTree.docs,
              editor: siteTree.editor,
              showcase: siteTree.showcase,
            }}
          />
        </div>
      </aside>
    </div>
  )
}
