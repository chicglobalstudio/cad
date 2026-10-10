import { PageWrapper, SplashLayout } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Units } from '@freesewing/react/components/Account'
import { Link } from 'components/Link'

export default function WelcomeUnitsPage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title="Welcome">
      <div className="flex flex-col items-center text-base-content px-4 py-12 prose">
        <div className="max-w-2xl w-full">
          <h1>Units</h1>
          <RoleBlock role="user">
            <Units welcome Link={Link} />
          </RoleBlock>
        </div>
      </div>
    </PageWrapper>
  )
}
