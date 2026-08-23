// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Pattern } from '@freesewing/react/components/Account'
import { PatternIcon } from '@freesewing/react/components/Icon'
import { Link } from 'components/Link'

export default function AccountMeasurementssetPage() {
  const { uuid } = useParams()

  return (
    <PageWrapper title="Pattern" Icon={PatternIcon}>
      <RoleBlock role="user">
        <Pattern Link={Link} uuid={uuid} />
      </RoleBlock>
    </PageWrapper>
  )
}
