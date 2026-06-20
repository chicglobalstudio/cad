import { PageWrapper } from 'components/Layout'
import { WarningIcon } from '@freesewing/react/components/Icon'

export default function NotFound() {
  return (
    <PageWrapper wide title="404: Page not found" Icon={WarningIcon}>
      <p>The page you were looking for does not exist or has been moved.</p>
    </PageWrapper>
  )
}
