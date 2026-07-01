import { PageWrapper } from 'components/Layout'
import { SplashLayout } from 'components/Layout'
import { SignUp } from '@freesewing/react/components/SignUp'

export default function SignUpPage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title="Join FreeSewing">
      <div className="flex flex-col items-center text-base-content px-4 py-12">
        <div className="max-w-lg w-full">
          <SignUp onSuccess={() => (window.location.href = '/welcome')} />
        </div>
      </div>
    </PageWrapper>
  )
}
