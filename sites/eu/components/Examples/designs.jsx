import { examples } from 'prebuild/design-examples.mjs'
import { imageCdnUrl } from '@freesewing/utils'
import { Link } from 'components/Link'
import { Popout } from '@freesewing/react/components/Popout'

export function DesignExamples({ design }) {
  if (!design || !examples[design] || examples[design].length < 1)
    return (
      <Popout type="note">
        Unfortunately, we do not have examples for this design yet. Hopefully, someone will post one
        soon.
      </Popout>
    )

  return (
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3 2xl:grid-cols-4">
      {examples[design].map((example) => (
        <Link
          key={example.id}
          href={`/showcase/${example.id}/`}
          title={example.title}
          className="w-full aspect-square rounded-lg shadow"
          style={{
            backgroundImage: `url(${imageCdnUrl({ type: 'showcase', id: example.id })})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
          }}
        />
      ))}
    </div>
  )
}
