// Dependencies
import { getSearchParam } from '@freesewing/utils'
// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { SplashLayout } from 'components/Layout'
import { SignInConfirmation } from '@freesewing/react/components/SignIn'

export default function SignConfirmationInPage() {
  // Clean URL = uuid (/confirm/signup/uuid)
  const { uuid } = useParams()
  // Dirty URL = altId (/confirm/signup?id=uuid)
  const altId = getSearchParam('id')

  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper>
      <div className="flex flex-col items-center text-base-content px-4 py-12">
        <div className="max-w-lg w-full">
          <SignInConfirmation
            onSuccess={() => (window.location.href = '/account')}
            id={uuid ? uuid : altId}
          />
        </div>
      </div>
    </PageWrapper>
  )
}
