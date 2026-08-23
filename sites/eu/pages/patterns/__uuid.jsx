// Hooks
import { useParams } from 'react-router'
// Components
import { PageWrapper } from 'components/Layout'
import { RoleBlock } from '@freesewing/react/components/Role'
import { PublicPattern } from '@freesewing/react/components/PublicPattern'
import { PatternIcon } from '@freesewing/react/components/Icon'
import { Link } from 'components/Link'

export default function PublicPatternPage() {
  const { uuid } = useParams()

  return (
    <PageWrapper title="Pattern" Icon={PatternIcon}>
      <PublicPattern Link={Link} uuid={uuid} />
    </PageWrapper>
  )
}
