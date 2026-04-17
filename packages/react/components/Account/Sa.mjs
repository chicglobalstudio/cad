// Context
import { LoadingStatusContext } from '@freesewing/react/context/LoadingStatus'
// Hooks
import React, { useState, useContext } from 'react'
import { useAccount } from '@freesewing/react/hooks/useAccount'
import { useBackend } from '@freesewing/react/hooks/useBackend'
// Components
import { NumberInput, ListInput } from '@freesewing/react/components/Input'
import { NoIcon, OkIcon, ApplyIcon, SaveIcon } from '@freesewing/react/components/Icon'
import { measurementAsUnits, measurementAsMm, round } from '@freesewing/utils'

/**
 * A component to manage the user's default seam allowance
 *
 * @component
 * @returns {JSX.Element}
 */
export const Sa = () => {
  // Hooks
  const { account, setAccount } = useAccount()
  const { setLoadingStatus } = useContext(LoadingStatusContext)
  const backend = useBackend()

  const units = account.imperial ? 'imperial' : 'metric'

  // State
  const initialSa = account?.sa > 0 ? account.sa : 10
  const [selection, setSelection] = useState(account?.sa > 0 ? 'yes' : 'no')
  const [manualEdit, setManualEdit] = useState(measurementAsUnits(initialSa, units))

  // Helper method to update account
  const updateAccount = async (val) => {
    setLoadingStatus([true, 'Saving seam allowance'])
    const [status, body] = await backend.updateAccount({
      sa: val,
    })
    if (status === 200 && body.result === 'success') {
      setAccount(body.account)
      setSelection(body.account.sa > 0 ? 'yes' : 'no')
      setManualEdit(measurementAsUnits(body.account.sa > 0 ? body.account.sa : 10, units))
      setLoadingStatus([true, 'Seam allowance updated', true, true])
    } else setLoadingStatus([true, 'Something went wrong. Please report this', true, true])
  }

  const updateSelection = (val) => {
    if (val !== selection) {
      if (val === 'no') updateAccount(0)
      else {
        setSelection('yes')
        // if currently 0, we'll set manualEdit to 1cm/10mm but not yet save to account
        if (account?.sa <= 0) setManualEdit(measurementAsUnits(10, units))
      }
    }
  }

  const updateSa = () => {
    const mmVal = round(measurementAsMm(manualEdit, units), 3)
    if (mmVal !== account.sa) updateAccount(mmVal)
  }

  const unitLabel = units === 'imperial' ? 'inch' : 'cm'

  return (
    <div className="tw:w-full">
      <ListInput
        id="account-sa-selection"
        label="Do you want a default seam allowance?"
        list={['no', 'yes'].map((val) => ({
          val,
          label: (
            <div className="tw:flex tw:flex-row tw:items-center tw:w-full tw:justify-between">
              <span>{val === 'yes' ? 'Yes, please' : 'No, thanks'}</span>
              {val === 'yes' ? (
                <OkIcon className="tw:w-8 tw:h-8 tw:text-success" stroke={4} />
              ) : (
                <NoIcon className="tw:w-8 tw:h-8 tw:text-error" stroke={3} />
              )}
            </div>
          ),
          desc:
            val === 'yes'
              ? `A default seam allowance makes it easier to draft patterns with seam allowance included.`
              : `You can always add seam allowance to individual patterns, but we won't add any by default.`,
        }))}
        current={selection}
        update={updateSelection}
      />

      {selection === 'yes' ? (
        <div className="tw:daisy-form-control tw:mb-2 tw:w-full tw:mt-4 tw:px-2">
          <div className="tw:daisy-label tw:font-medium tw:text-accent">
            <label className="tw:daisy-label-text">
              <em>Enter your preferred seam allowance</em>
            </label>
          </div>
          <label className="tw:daisy-input-group tw:daisy-input-group-sm tw:flex tw:flex-row tw:items-center tw:gap-2 tw:-mt-4">
            <NumberInput
              current={manualEdit}
              update={setManualEdit}
              valid={(val) => measurementAsMm(val, units) > 0}
            />
            <span className="tw:mt-2">{unitLabel}</span>
            <button
              className="tw:daisy-btn tw:daisy-btn-secondary tw:mt-2"
              onClick={updateSa}
              disabled={measurementAsMm(manualEdit, units) === account.sa}
            >
              Save <ApplyIcon />
            </button>
          </label>
        </div>
      ) : null}
    </div>
  )
}
