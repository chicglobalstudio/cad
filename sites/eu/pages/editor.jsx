import React, { useState } from 'react'
import { Editor } from '@freesewing/react/components/Editor'

export default function EditorPage() {
  const [title, setTitle] = useState('Pattern Editor')

  // Update document title when pattern editor sets a title
  const handleSetTitle = (t) => {
    setTitle(t)
    document.title = t ? `${t} — FreeSewing` : 'FreeSewing'
  }

  return (
    <div className="tw:w-full tw:h-[calc(100vh-4rem)]">
      <Editor
        setTitle={handleSetTitle}
        measurementHelpProvider={(m) => `/docs/measurements/${m.toLowerCase()}`}
      />
    </div>
  )
}
