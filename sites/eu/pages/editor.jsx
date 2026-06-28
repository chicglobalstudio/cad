import { useState } from 'react'
import { useParams } from 'react-router'
import { Editor } from '@freesewing/react/components/Editor'
import { PageWrapper } from 'components/Layout'
import { SplashLayout } from 'components/Layout'

export default function EditorPage() {
  // We maintain the title page here
  const [title, setTitle] = useState('Pattern Editor')

  // Update document title when pattern editor sets a title
  const handleSetTitle = (t) => {
    setTitle(t)
    document.title = t ? `${t} — FreeSewing` : 'FreeSewing'
  }

  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title={title} footer={false}>
      <Editor
        setTitle={handleSetTitle}
        measurementHelpProvider={(m) => `/docs/measurements/${m.toLowerCase()}`}
        urlParamDesign="design"
        urlParamView="view"
        getUrlParams={useParams}
      />
    </PageWrapper>
  )
}
