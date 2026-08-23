// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Set } from '@freesewing/react/components/Account'
import { MeasurementsSetIcon } from '@freesewing/react/components/Icon'
import { Link } from 'components/Link'

export default function AccountMeasurementssetPage() {
  const { uuid } = useParams()

  return (
    <PageWrapper title="Measurement Set" Icon={MeasurementsSetIcon}>
      <RoleBlock role="user">
        <Set
          Link={Link}
          uuid={uuid}
          measurementHelpProvider={(m) => `/docs/measurements/${m.toLowerCase()}`}
        />
      </RoleBlock>
    </PageWrapper>
  )
}
