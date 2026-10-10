import { PageWrapper, SplashLayout } from 'components/Layout'
import { Link } from 'components/Link'
import { SignUp } from '@freesewing/react/components/SignUp'

export default function SignUpPage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title="Join FreeSewing">
      <div className="flex flex-col items-center text-base-content px-4 py-12 prose">
        <div className="max-w-2xl w-full">
          <SignUp onSuccess={() => (window.location.href = '/welcome')} Link={Link} />
        </div>
      </div>
    </PageWrapper>
  )
}
