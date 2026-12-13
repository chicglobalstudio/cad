import { Popout } from '@freesewing/react/components/Popout'
import { Link } from 'components/Link'
import { Newsletter } from '@freesewing/react/components/Account'
import { NewsletterSignup } from '@freesewing/react/components/Newsletter'
import { UserVisitorContent } from '@freesewing/react/components/Role'

export const NewsletterPost = ({ children, ...props }) => (
  <div className="prose">
    {children}
    <div className="my-12">
      <UserVisitorContent
        userContent={<Newsletter Link={Link} />}
        visitorContent={<NewsletterSignup />}
      />
    </div>
  </div>
)
