// Dependencies
import { orderBy, imageStaticUrl } from '@freesewing/utils'
import { showcaseTimeline } from 'prebuild/sitetree-showcase.mjs'
import { about } from '@freesewing/collection'
// Components
import { Link } from 'components/Link'
import { PageWrapper } from 'components/Layout'
import { PostByline } from 'components/Post'
import { ShowcaseTags } from 'components/Showcase'
import { ShowcaseIcon } from '@freesewing/react/components/Icon'
import { ImageCard, CardGrid } from '@freesewing/react/components/Card'
import { TimeAgo } from '@freesewing/react/components/Time'
import { DesignInfo } from '@freesewing/react/components/Collection'

export default function ShowcaseListPage({ tag = false }) {
  const tagPosts = orderBy(Object.values(showcaseTimeline), 'date', 'desc').filter((post) =>
    post.tags.includes(tag)
  )

  return (
    <PageWrapper title={`FreeSewing Showcase: ${about[tag]?.name || tag}`} Icon={ShowcaseIcon} wide>
      <DesignInfo design={tag} Link={Link} />

      <CardGrid>
        {tagPosts.map((post) => (
          <ImageCard
            key={post.path}
            title={post.title}
            href={post.path}
            img={imageStaticUrl({ type: 'showcase', id: post.path.split('/').pop() })}
            desc={<PostByline post={post} noLinks />}
            Link={Link}
          />
        ))}
      </CardGrid>
    </PageWrapper>
  )
}
