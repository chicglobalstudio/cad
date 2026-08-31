// Dependencies
import { getSearchParam } from '@freesewing/utils'
// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Set } from '@freesewing/react/components/Account'
import { MeasurementsSetIcon } from '@freesewing/react/components/Icon'
import { Link } from 'components/Link'

export default function AccountMeasurementssetPage() {
  // Clean URL = uuid (/account/data/sets/uuid)
  const { uuid } = useParams()
  // Dirty URL = altId (/account/data/sets/set?uuid=uuid)
  const altId = getSearchParam('uuid')

  return (
    <PageWrapper title="Measurement Set" Icon={MeasurementsSetIcon}>
      <RoleBlock role="user">
        <Set
          Link={Link}
          uuid={uuid ? uuid : altId}
          measurementHelpProvider={(m) => `/docs/measurements/${m.toLowerCase()}`}
        />
      </RoleBlock>
    </PageWrapper>
  )
}
