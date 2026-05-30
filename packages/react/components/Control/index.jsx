import React from 'react'
import { controlDesc } from '@freesewing/config'
import { BulletIcon } from '@freesewing/react/components/Icon'

/**
 * A component to render a visualisation of the user's control/UX setting
 *
 * @component
 * @param {object} props - All component props
 * @param {number} props.control - The user's control setting (a number)
 * @returns {JSX.Element}
 */
export const ControlScore = ({ control }) =>
  control ? (
    <div className={`flex flex-row items-center text-base-content`}>
      {Object.keys(controlDesc).map((score) => (
        <BulletIcon fill={control >= score ? true : false} className="w-6 h-6 -ml-1" key={score} />
      ))}
    </div>
  ) : null
