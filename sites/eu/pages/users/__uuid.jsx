// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { UserIcon } from '@freesewing/react/components/Icon'
import { RoleBlock } from '@freesewing/react/components/Role'
import { UserProfile } from '@freesewing/react/components/Profile'

export default function UserProfilePage() {
  const { uuid } = useParams()

  return (
    <PageWrapper title="User Profile" Icon={UserIcon}>
      <RoleBlock role="user">
        <UserProfile uuid={uuid} />
      </RoleBlock>
    </PageWrapper>
  )
}
