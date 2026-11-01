// Dependencies
import { getSearchParam } from '@freesewing/utils'
// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { SplashLayout } from 'components/Layout'
import { EmailChangeConfirmation } from '@freesewing/react/components/Account'

export default function EmailChangeConfirmationInPage() {
  // Clean URL = uuid (/confirm/emailchange/uuid)
  const { uuid } = useParams()
  // Dirty URL = altId (/confirm/emailchange?id=uuid)
  const altId = getSearchParam('id')

  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper>
      <div className="flex flex-col items-center text-base-content px-4 py-12">
        <div className="max-w-4xl w-full">
          <EmailChangeConfirmation
            onSuccess={() => (window.location.href = '/account')}
            id={uuid ? uuid : altId}
          />
        </div>
      </div>
    </PageWrapper>
  )
}
