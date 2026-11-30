// Dependencies
import { linkClasses } from '@freesewing/utils'
import { urls } from '@freesewing/config'
// Components
import { Link } from 'components/Link'
import { PageWrapper, SplashLayout } from 'components/Layout'
import { ModalWrapper } from '@freesewing/react/components/Modal'
import { ModalContext } from '@freesewing/react/context/Modal'
import { FreeSewingIcon } from '@freesewing/react/components/Icon'
import { Highlight } from '@freesewing/react/components/Highlight'
import SetupStudio from 'includes/setup-studio.mdx'
import SetupMonorepo from 'includes/setup-monorepo.mdx'

export default function HomePage() {
  return (
    <PageWrapper
      wide
      layout={SplashLayout}
      withoutContentWrapper
      title={`FreeSewing documentation for developers and contributors`}
      description="FreeSewing is an open source Javascript library for parametric sewing patterns"
    >
      <div className="max-w-7xl mx-auto my-12 px-4">
        <div className="text-center prose mb-8">
          <FreeSewingIcon className="w-48 h-48 mx-auto pr-3" />
          <h1>FreeSewing</h1>
          <h4>An open source Javascript library for parametric sewing patterns</h4>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card title="Custom-Fit Fashion" icon="👕">
            <p>
              FreeSewing is the leading open source library for on-demand garment manufacturing.
            </p>
            <p>
              Loved by home sewers and fashion entrepreneurs alike, we provide the tech stack for
              your creative endeavours.
            </p>
          </Card>
          <Card title="Patterns as Code" icon="🤓">
            <p>
              FreeSewing designs are implemented as code giving you unmatched power and flexibility.
            </p>
            <p>
              You can mix and match parts from different designs, extend them, or add options that
              turn one base design into many.
            </p>
          </Card>
          <Card title="To go fast, go alone" icon="🚀">
            <p>
              All you need is <a href="https://nodejs.org/">NodeJS</a>, then run:
            </p>
            <Highlight title="Setup the FreeSewing studio" language="bash">
              npx @freesewing/studio
            </Highlight>
            <p>
              This command will setup the stand-alone FreeSewing development environment for you.{' '}
              <Link href="/tutorials/getting-started-linux/dev-setup">Learn more</Link>.
            </p>
          </Card>
          <Card title="To go far, go together" icon="🧑‍🤝‍🧑">
            <p>
              First,{' '}
              <a href="https://codeberg.org/freesewing/freesewing/fork">
                fork our monorepo on Codeberg
              </a>
              , then run:
            </p>
            <Highlight title="Setup the FreeSewing monorepo" language="bash">
              {['git clone <url to your fork>', 'cd freesewing', 'npm run kickstart'].join('\n')}
            </Highlight>
            <p>This will set up the FreeSewing monorepo on your local system.</p>
          </Card>
          <Card title="Documentation for developers & contributors" icon="📖">
            <p>
              We have <Link href="/guides/">Guides</Link>, <Link href="/howtos/">Howtos</Link>,{' '}
              <Link href="/tutorials/">Tutorials</Link>, as well as{' '}
              <Link href="/reference/">Reference Documentation</Link> covering the FreeSewing
              ecosystem.
            </p>
            <p>
              For documentation for makers, please refer to <a href={urls.website}>FreeSewing.eu</a>
              .
            </p>
          </Card>
          <Card title="Git good scrub" icon="🐙">
            <p>
              If you come from a maker background -- rather than a developer background -- learning
              to use <a href="https://git-scm.com/">git</a> may seem like a daunting task.
            </p>
            <p>
              Fear not, we have created a <Link href="/training/git/">git training course</Link>{' '}
              that will take you from zero to hero in a couple of hours.
            </p>
          </Card>
        </div>
      </div>
    </PageWrapper>
  )
}

const Card = ({ title, icon, children }) => (
  <div className="border border-primary/20 rounded-lg shadow p-2 px-4 lg:px-6 prose w-full bg-primary/5">
    <h3 className="flex flex-row items-center justify-between w-full">
      <span>{title}</span>
      <span>{icon}</span>
    </h3>
    <div className="text-lg">{children}</div>
  </div>
)
