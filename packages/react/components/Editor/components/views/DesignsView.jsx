import React from 'react'
import { Collection } from '@freesewing/react/components/Collection'

/**
 * The designs view is loaded if and only if no design name is passed to the editor
 *
 * @param {Object} props - All the props
 * @param {Object} update - ViewWrapper state update object
 */
export const DesignsView = ({ update }) => (
  <div className="text-center mt-8 mb-24 p-2 lg: p-8">
    <h1 className="prose">Choose a design from the FreeSewing collection</h1>
    <Collection
      editor
      onClick={(design) => {
        update.design(design)
        update.view('draft')
      }}
    />
  </div>
)
