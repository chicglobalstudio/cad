import { useLocation } from 'react-router'
import { measurements } from '@freesewing/i18n'
import { Tab, Tabs } from '@freesewing/react/components/Tab'
import { images as sarahImages } from 'lib/sarah/index.mjs'
import { images as timImages } from 'lib/tim/index.mjs'

const seated = ['crotchdepth']

const style = {
  backgroundSize: 'cover',
  width: '100%',
  display: 'block',
  aspectRatio: '4/3',
}

const caseMap = {}
for (const m of Object.keys(measurements)) caseMap[m.toLowerCase()] = m

export const MeasurementImage = (props) => {
  const location = useLocation()

  const m = props.m
    ? props.m.toLowerCase()
    : location.pathname.split('/').filter(Boolean).pop()?.toLowerCase()

  const mappedMeasurement = measurements[caseMap[m]]
  if (!m || !mappedMeasurement) {
    return <p className="text-error text-sm">Unable to match "{m}" to a measurement</p>
  }

  const pose = seated.includes(m) ? 'seated' : 'standing'

  const sarahImg = sarahImages[m]
  const timImg = timImages[m]

  if (!sarahImg || !timImg) {
    return <p className="text-warning text-sm">No measurement image available for "{m}"</p>
  }

  return (
    <Tabs tabs="sara, tim">
      <Tab>
        <img
          height={sarahImg.height}
          width={sarahImg.width}
          src={sarahImg.src || sarahImg}
          alt={mappedMeasurement}
          style={{
            ...style,
            backgroundImage: `url(https://cdn.freesewing.eu/ui/sarah-${pose}.webp)`,
          }}
        />
      </Tab>
      <Tab>
        <img
          height={timImg.height}
          width={timImg.width}
          src={timImg.src || timImg}
          alt={mappedMeasurement}
          style={{
            ...style,
            backgroundImage: `url(https://cdn.freesewing.eu/ui/tim-${pose}.webp)`,
          }}
        />
      </Tab>
    </Tabs>
  )
}
