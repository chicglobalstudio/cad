import { useState } from 'react'
import { Editor } from '@freesewing/react/components/Editor'
import { PageWrapper } from 'components/Layout'
import { SplashLayout } from 'components/Layout'

export default function EditorPage() {
  const [title, setTitle] = useState('Pattern Editor')

  // Update document title when pattern editor sets a title
  const handleSetTitle = (t) => {
    setTitle(t)
    document.title = t ? `${t} — FreeSewing` : 'FreeSewing'
  }

  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper>
      <Editor
        setTitle={handleSetTitle}
        measurementHelpProvider={(m) => `/docs/measurements/${m.toLowerCase()}`}
      />
    </PageWrapper>
  )
}
