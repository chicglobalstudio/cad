// Dependencies
import { getSearchParam } from '@freesewing/utils'
// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { CuratedMeasurementsSetIcon } from '@freesewing/react/components/Icon'
import { CuratedSet } from '@freesewing/react/components/CuratedSet'
import { Link } from 'components/Link'

export default function UserProfilePage() {
  // Clean URL = uuid (/users/uuid)
  const { uuid } = useParams()
  // Dirty URL = altId (/users?id=uuid)
  const altId = getSearchParam('id')

  return (
    <PageWrapper title="Curated Measurements Set" Icon={CuratedMeasurementsSetIcon}>
      <CuratedSet Link={Link} uuid={uuid ? uuid : altId} />
    </PageWrapper>
  )
}
