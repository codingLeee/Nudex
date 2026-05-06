import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import './style.scss'
import { toPercentString, toTickSizeRoundString } from '@/components/trade/utils/funcs'

const defaultSlice = 4
const PADDING = 2
export default function NumberRatio({
  value = '0',
  onChange,
  slices = defaultSlice,
  maxAxisValue = 100,
  quote = '%',
  type = 'fixedValue',
  minValue = 0,
  maxValue = 1,
  step = 0.01,
  className,
}) {
  const [needTimeFunc, setNeedTimeFunc] = useState(type === 'fixedValue')
  const cursorEnableRef = useRef(false)
  const sliceList = useMemo(() => {
    return new Array(slices).fill(1)
  }, [slices])
  const handleOnSelect = useCallback(
    (val) => {
      if (Number(val) > maxValue) {
        val = maxValue
      }
      if (Number(val) < minValue) {
        val = minValue
      }
      onChange(Number(val) ? toTickSizeRoundString(val, step) : '')
    },
    [step, minValue, maxValue],
  )
  const handlePieceClick = useCallback(
    (idx, ev) => {
      ev.stopPropagation()
      setNeedTimeFunc(true)
      const val = (idx / slices) * maxValue
      if (val >= minValue) {
        onChange(maxValue ? toTickSizeRoundString(val, step) : '')
      }
    },
    [onChange, maxValue, step],
  )
  const handleClick = useCallback(
    (ev) => {
      if (type === 'anyValue') {
        setNeedTimeFunc(true)
        const totalWidth = ev.currentTarget.clientWidth
        const posX = ev.clientX - ev.currentTarget.getBoundingClientRect().x
        let value
        switch (true) {
          case posX + PADDING + 2 >= totalWidth:
            value = maxValue
            break
          case posX <= PADDING:
            value = 0
            break
          default:
            value = maxValue ? toTickSizeRoundString((posX / totalWidth) * maxValue, step) : ''
        }
        handleOnSelect(String(value))
      }
    },
    [type, maxValue, step, handleOnSelect],
  )
  const handleMove = useCallback(
    (ev) => {
      if (type === 'anyValue' && cursorEnableRef.current) {
        const totalWidth = ev.currentTarget.clientWidth
        const posX = ev.clientX - ev.currentTarget.getBoundingClientRect().x
        let value
        switch (true) {
          case posX + PADDING + 2 >= totalWidth:
            value = maxValue
            break
          case posX <= PADDING:
            value = 0
            break
          default:
            value = maxValue ? toTickSizeRoundString((posX / totalWidth) * maxValue, step) : ''
        }
        handleOnSelect(String(value))
      }
    },
    [type, maxValue, step, handleOnSelect],
  )
  const handleMouseDown = useCallback(() => {
    if (type === 'anyValue') {
      setNeedTimeFunc(false)
      cursorEnableRef.current = true
    }
  }, [type])
  const handleMouseLeaveOrUp = useCallback(() => {
    if (type === 'anyValue') {
      cursorEnableRef.current = false
    }
  }, [type])
  const posLeft = useMemo(() => {
    return maxValue === 0
      ? '0'
      : Number(value) > maxValue
        ? '100%'
        : toPercentString(Number(value) / maxValue, 0)
  }, [value, maxValue])
  useEffect(() => {
    if (Number(value) && Number(value) > maxValue) {
      onChange(String(maxValue))
    }
  }, [value, maxValue])
  return (
    <div
      className={`x-number-ratio-ctr${className ? ` ${className}` : ''}${
        maxValue === 0 ? ' disable-ratio-ctr' : ''
      }`}
    >
      <div
        className={`x-number-ratio${type === 'anyValue' ? ' type-any-value' : ''}`}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeaveOrUp}
        onMouseUp={handleMouseLeaveOrUp}
        onMouseMove={handleMove}
      >
        <div
          className={`x-number-ratio-cursor${needTimeFunc ? ' need-time-function' : ''}`}
          style={{ left: posLeft }}
        />
        <div
          className={`x-number-radio-current${needTimeFunc ? ' need-time-function' : ''}`}
          style={{ width: posLeft }}
        />

        {sliceList.map((_, idx) => {
          const ratioVal = toPercentage(idx, slices)
          const currentIdx = Math.ceil((Number(value) / maxValue) * slices)
          const className =
            idx < currentIdx
              ? 'x-number-ratio-piece piece-in'
              : idx === currentIdx && type === 'fixedValue'
                ? 'x-number-ratio-piece piece-in last'
                : 'x-number-ratio-piece'
          return (
            <div
              key={idx}
              className={`${className}${type === 'fixedValue' ? ' type-fixed-value' : ''}`}
              style={{ left: idx === 0 ? `${PADDING}px` : `${ratioVal}%` }}
              data-ratio-txt={`${Math.floor((Number(ratioVal) * maxAxisValue) / 100)}${quote}`}
              onClick={(ev) => handlePieceClick(idx, ev)}
            />
          )
        })}
        <div
          className={
            Math.floor(Number(value) / maxValue) === 1
              ? 'x-number-ratio-piece piece-in last'
              : 'x-number-ratio-piece'
          }
          style={{ right: `${PADDING}px` }}
          data-ratio-txt={`${maxAxisValue}${quote}`}
          onClick={(ev) => handlePieceClick(slices, ev)}
        />
      </div>
    </div>
  )
}
function toPercentage(numerator, denominator) {
  return `${((numerator / denominator) * 100).toFixed(2)}`
}
