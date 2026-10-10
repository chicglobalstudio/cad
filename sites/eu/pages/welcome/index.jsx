import { PageWrapper, SplashLayout } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Control } from '@freesewing/react/components/Account'
import { Link } from 'components/Link'

export default function WelcomeStartPage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title="Welcome">
      <div className="flex flex-col items-center text-base-content px-4 py-12 prose">
        <div className="max-w-2xl w-full">
          <h1>Welcome</h1>
          <p>We will ask you a few questions to set up your account. This won&apos;t take long.</p>
          <RoleBlock role="user">
            <Control welcome Link={Link} />
          </RoleBlock>
        </div>
      </div>
    </PageWrapper>
  )
}
