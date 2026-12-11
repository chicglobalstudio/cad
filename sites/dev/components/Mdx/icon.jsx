import * as allIcons from '@freesewing/react/components/Icon'
import { capitalize } from '@freesewing/utils'
import { Popout } from '@freesewing/react/components/Popout'

export const Icon = (props) => {
  const Icon = capitalize(props.name) + 'Icon'
  const Component = allIcons[Icon] || NoSuchIcon

  return <Component {...props} />
}

const NoSuchIcon = ({ name }) => (
  <Popout type="fixme" title="Error in Icon component">
    No such icon: {name}
  </Popout>
)
