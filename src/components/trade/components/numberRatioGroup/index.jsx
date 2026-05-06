import { useCallback, useEffect, useRef, useState } from 'react'

import './style.scss'
import { toTickSizeRoundString } from '@/components/trade/utils/funcs'
import { getStoreItem } from '@/components/trade/utils/funcs/tradeStore'

const PADDING = 2
let ENUM_GroupType
;(function (ENUM_GroupType) {
  ENUM_GroupType['anyValue'] = 'anyValue'
  ENUM_GroupType['fixedValue'] = 'fixedValue'
})(ENUM_GroupType || (ENUM_GroupType = {}))
const defaultType = ENUM_GroupType.anyValue
const stopList = [25, 50, 75, 100]
export default function NumberRatioGroup({
  storeKey,
  value = '0',
  cross,
  onChange,
  minValue = 0,
  maxValue = 1,
  step = 0.01,
  className,
}) {
  const [groupType] = useState(() =>
    storeKey ? getStoreItem(storeKey) || defaultType : defaultType,
  )
  const [needTimeFunc, setNeedTimeFunc] = useState(true)
  const [currentPercentNum, setCurrentPercentNum] = useState(0)
  const cursorEnableRef = useRef(false)
  const lastPercentNumRef = useRef(0)
  const handleOnSelect = useCallback(
    (val) => {
      if (Number(val) > maxValue) {
        val = maxValue
      }
      if (Number(val) && Number(val) < minValue) {
        val = minValue
      }
      onChange(Number(val) ? toTickSizeRoundString(val, step) : '')
    },
    [step, minValue, maxValue],
  )
  const handlePieceClick = useCallback(
    (value) => {
      if (maxValue) {
        onChange(toTickSizeRoundString((maxValue * value) / 100, step))
      }
    },
    [onChange, maxValue, step],
  )
  const handleClick = useCallback(
    (ev) => {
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
    },
    [maxValue, step, handleOnSelect],
  )
  const handleMove = useCallback(
    (ev) => {
      if (cursorEnableRef.current) {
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
    [maxValue, step, handleOnSelect],
  )
  const handleMouseDown = useCallback(() => {
    setNeedTimeFunc(false)
    cursorEnableRef.current = true
  }, [])
  const handleMouseLeaveOrUp = useCallback(() => {
    cursorEnableRef.current = false
  }, [])
  // const handleChangeType = useCallback(() => {
  //   const newType =
  //     groupType === ENUM_GroupType.anyValue ? ENUM_GroupType.fixedValue : ENUM_GroupType.anyValue
  //   if (newType !== groupType) {
  //     setGroupType(newType)
  //     if (storeKey) {
  //       setStoreItem(storeKey, newType)
  //     }
  //   }
  // }, [groupType])
  useEffect(() => {
    if (value) {
      const newVal = String((Number(maxValue) * lastPercentNumRef.current) / 100)
      onChange(toTickSizeRoundString(newVal, step))
    }
  }, [cross])
  useEffect(() => {
    const tempNum =
      maxValue === 0 || Number(value) === 0
        ? 0
        : Number(value) > maxValue
          ? 100
          : Math.round((Number(value) / maxValue) * 10000) / 100
    lastPercentNumRef.current = tempNum
    setCurrentPercentNum(tempNum)
  }, [value, maxValue])
  return (
    <div
      className={`x-ratio-group-ctr${
        groupType === ENUM_GroupType.fixedValue ? ' x-ratio-group-ctr-fixed' : ''
      }`}
    >
      <div
        className={`x-ratio-ctr${className ? ` ${className}` : ''}${
          maxValue === 0 ? ' disable-ratio-ctr' : ''
        }`}
      >
        {groupType === ENUM_GroupType.anyValue ? (
          <>
            <div
              className="x-ratio type-any-value"
              onClick={handleClick}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeaveOrUp}
              onMouseUp={handleMouseLeaveOrUp}
              onMouseMove={handleMove}
            >
              <div
                className={`x-ratio-cursor${needTimeFunc ? ' need-time-function' : ''}`}
                style={{ left: `${currentPercentNum}%` }}
                data-value={`${currentPercentNum}%`}
              />
              <div
                className={`x-radio-current${needTimeFunc ? ' need-time-function' : ''}`}
                style={{ width: `${currentPercentNum}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-2 text-[rgba(255,255,255,0.6)]">
              <div>0%</div>
              <div>25%</div>
              <div>50%</div>
              <div>75%</div>
              <div>100%</div>
            </div>
          </>
        ) : (
          <div className="x-ratio-stop-ctr">
            {stopList.map((item) => (
              <div
                key={item}
                className={`x-ratio-stop${currentPercentNum === item ? ' stop-current' : ''}`}
                onClick={() => handlePieceClick(item)}
              >
                {item}%
              </div>
            ))}
          </div>
        )}
      </div>

      {/*<div className="x-ratio-group-icon-ctr" onClick={handleChangeType}>*/}
      {/*  <Icon*/}
      {/*    name={groupType === ENUM_GroupType.fixedValue ? 'slider-line' : 'slider-dotted'}*/}
      {/*    className="x-ratio-group-icon"*/}
      {/*  />*/}
      {/*</div>*/}
    </div>
  )
}
