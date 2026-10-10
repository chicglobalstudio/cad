import { PageWrapper, SplashLayout } from 'components/Layout'
import { Link } from 'components/Link'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Compare } from '@freesewing/react/components/Account'

export default function WelcomeComparePage() {
  return (
    <PageWrapper wide layout={SplashLayout} withoutContentWrapper title="Compare">
      <div className="flex flex-col items-center text-base-content px-4 py-12 prose">
        <div className="max-w-2xl w-full">
          <RoleBlock role="user">
            <h1>Compare</h1>
            <Compare welcome Link={Link} />
          </RoleBlock>
        </div>
      </div>
    </PageWrapper>
  )
}
