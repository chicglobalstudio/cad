// Dependencies
import { getSearchParam } from '@freesewing/utils'
// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { UserIcon } from '@freesewing/react/components/Icon'
import { RoleBlock } from '@freesewing/react/components/Role'
import { UserProfile } from '@freesewing/react/components/Profile'
import { Link } from 'components/Link'

export default function UserProfilePage() {
  // Clean URL = uuid (/users/uuid)
  const { uuid } = useParams()
  // Dirty URL = altId (/users?id=uuid)
  const altId = getSearchParam('id')

  return (
    <PageWrapper title="User Profile" Icon={UserIcon}>
      <RoleBlock role="user">
        <UserProfile uuid={uuid ? uuid : altId} Link={Link} />
      </RoleBlock>
    </PageWrapper>
  )
}
