import { PageWrapper } from 'components/Layout'
import { SplashLayout } from 'components/Layout'
import { SignIn } from '@freesewing/react/components/SignIn'

export default function SignInPage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper>
      <div className="flex flex-col items-center text-base-content px-4 py-12">
        <div className="max-w-lg w-full">
          <SignIn onSuccess={() => (window.location.href = '/account')} silent />
        </div>
      </div>
    </PageWrapper>
  )
}
