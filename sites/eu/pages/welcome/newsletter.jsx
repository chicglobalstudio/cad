import { PageWrapper, SplashLayout } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Newsletter } from '@freesewing/react/components/Account'
import { Link } from 'components/Link'

export default function WelcomeNewsletterPage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title="Newsletter">
      <div className="flex flex-col items-center text-base-content px-4 py-12 prose">
        <div className="max-w-2xl w-full">
          <RoleBlock role="user">
            <h1>Newsletter</h1>
            <Newsletter welcome Link={Link} />
          </RoleBlock>
        </div>
      </div>
    </PageWrapper>
  )
}
