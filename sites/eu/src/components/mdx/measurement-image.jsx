import React from 'react'
import { useLocation } from 'react-router'
import { measurements } from '@freesewing/i18n'
import Tabs from '../tabs.jsx'
import TabItem from '../tab-item.jsx'
import { images as sarahImages } from '@site/src/theme/MDXComponents/sarah/index.mjs'
import { images as timImages } from '@site/src/theme/MDXComponents/tim/index.mjs'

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
    return <p className="tw:text-error tw:text-sm">Unable to match "{m}" to a measurement</p>
  }

  const pose = seated.includes(m) ? 'seated' : 'standing'

  const sarahImg = sarahImages[m]
  const timImg = timImages[m]

  if (!sarahImg || !timImg) {
    return <p className="tw:text-warning tw:text-sm">No measurement image available for "{m}"</p>
  }

  return (
    <Tabs>
      <TabItem value="sarah" label="Sarah">
        <img
          height={sarahImg.height}
          width={sarahImg.width}
          src={sarahImg.src || sarahImg}
          alt={mappedMeasurement}
          style={{ ...style, backgroundImage: `url(/img/sarah-${pose}.jpg)` }}
        />
      </TabItem>
      <TabItem value="tim" label="Tim">
        <img
          height={timImg.height}
          width={timImg.width}
          src={timImg.src || timImg}
          alt={mappedMeasurement}
          style={{ ...style, backgroundImage: `url(/img/tim-${pose}.jpg)` }}
        />
      </TabItem>
    </Tabs>
  )
}
