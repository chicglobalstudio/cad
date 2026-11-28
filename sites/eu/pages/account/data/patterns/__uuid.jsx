// Dependencies
import { getSearchParam } from '@freesewing/utils'
// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { Pattern } from '@freesewing/react/components/Account'
import { PatternIcon } from '@freesewing/react/components/Icon'
import { Link } from 'components/Link'

export default function AccountMeasurementssetPage() {
  // Clean URL = uuid (/account/data/patterns/uuid)
  const { uuid } = useParams()
  // Dirty URL = altId (/account/data/patterns/pattern?uuid=uuid)
  const altId = getSearchParam('uuid')

  return (
    <PageWrapper title="Pattern" Icon={PatternIcon}>
      <RoleBlock role="user">
        <div className="prose">
          <Pattern Link={Link} uuid={uuid ? uuid : altId} />
        </div>
      </RoleBlock>
    </PageWrapper>
  )
}
