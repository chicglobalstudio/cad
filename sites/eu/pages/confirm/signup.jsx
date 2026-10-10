import { PageWrapper, SplashLayout } from 'components/Layout'
import { SignUpConfirmation } from '@freesewing/react/components/SignUp'

export default function SignUpConfirmPage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title="Join FreeSewing">
      <div className="tw:flex tw:flex-col tw:items-center tw:text-base-content tw:px-4 tw:py-12">
        <div className="flex flex-col items-center text-base-content px-4 py-12 prose">
          <div className="max-w-2xl w-full">
            <SignUpConfirmation onSuccess={() => (window.location.href = '/welcome')} silent />
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
