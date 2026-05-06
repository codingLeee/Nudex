import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import Icon from '@/components/public/icon'
import './style.scss'
import {
  bigNumberPlus,
  toPrecisionStringWithType,
  toTickSizeRoundString,
} from '@/components/trade/utils/funcs'

export default function OrderInput(inputOption) {
  const {
    type = 'number',
    value,
    precision = 2,
    maxNumber,
    minNumber = 0,
    onChange,
    step: iptStep,
    label,
    handleLabelClick,
    quickBtn,
    clearBtn = true,
    placeholder,
    className,
    name,
    endAdornment,
    disabled = false,
    autoFocusAfterDisabled = false, // disabled后自动聚焦
    mustValue = false, //必须要有数据 没有时填入最小值
    onFocus = () => {},
    onBlur = () => {},
    ...otherProps
  } = inputOption
  const [isFocus, setIsFocus] = useState(false)
  const minJudgeTimerRef = useRef(null) // 定时校验;
  const inputRef = useRef(null)

  useEffect(() => {
    if (autoFocusAfterDisabled && !disabled && inputRef.current) {
      inputRef.current?.focus()
    }
  }, [disabled, autoFocusAfterDisabled])

  const step = useMemo(() => {
    return iptStep === undefined ? Math.pow(10, -1 * precision) : iptStep
  }, [iptStep, precision])

  const withNumberEdge = useCallback(
    (val) => {
      const splitStr = val.split('.')
      // 清除多余小数点
      if (splitStr.length > 2) {
        splitStr.length = 2
      }
      // 小数位数
      if (splitStr.length === 2 && splitStr[1].length > precision) {
        splitStr[1] = splitStr[1].substring(0, precision)
      }
      let result = splitStr.join('.')
      if (maxNumber !== undefined && maxNumber < Number(result)) {
        result = maxNumber === 0 ? '' : toPrecisionStringWithType(maxNumber, precision)
      }
      return result
    },
    [precision, maxNumber],
  )
  const handleOnFocus = useCallback(() => {
    onFocus()
    setIsFocus(true)
  }, [onFocus])
  const handleOnBlur = useCallback(() => {
    onBlur()
    if (minJudgeTimerRef.current) {
      clearTimeout(minJudgeTimerRef.current)
    }
    if (type === 'number') {
      let tempVal = Number(value)
      if (tempVal) {
        if (minNumber > tempVal) {
          tempVal = minNumber
        }
      } else if (mustValue) {
        tempVal = minNumber
      }
      onChange(
        tempVal === 0
          ? ''
          : toPrecisionStringWithType(toTickSizeRoundString(tempVal, step), precision),
      )
    }
    setIsFocus(false)
  }, [onBlur, value, step, minNumber, name, precision, mustValue])
  const handleChange = useCallback(
    (ev) => {
      let val = ev.target.value
      // 兼容非数字
      if (type !== 'number') {
        onChange(val)
        return
      }
      // 清除非数字或多位小数点、0开头整数
      val = val
        .replace(/^\.|[^0-9\\.]/g, '')
        .replace(/\.+/g, '.')
        .replace(/^0+([1-9])/g, '$1')
      if (val) {
        val = precision ? withNumberEdge(val) : withNumberEdge(val.split('.')[0])
      }
      onChange(val)
      if (minJudgeTimerRef.current) {
        clearTimeout(minJudgeTimerRef.current)
      }
      minJudgeTimerRef.current = setTimeout(() => {
        minJudgeTimerRef.current = null
        let tempVal = Number(ev.target.value)
        if (tempVal && minNumber > tempVal) {
          tempVal = minNumber
        }
        onChange(tempVal === 0 ? '' : toTickSizeRoundString(tempVal, step))
      }, 8000)
    },
    [precision, step, withNumberEdge, minNumber, onChange],
  )
  const handleClear = useCallback(() => {
    onChange('')
  }, [onChange])
  const handleMinusByStep = useCallback(() => {
    const result = bigNumberPlus(Number(value), -step)
    onChange(result <= minNumber ? '' : toTickSizeRoundString(withNumberEdge(String(result)), step))
  }, [minNumber, value, withNumberEdge, step, onChange])
  const handleAddByStep = useCallback(() => {
    const result = bigNumberPlus(Number(value), Number(step))
    onChange(toTickSizeRoundString(withNumberEdge(String(result)), step))
  }, [value, withNumberEdge, step, onChange])
  const handleLabel = useCallback(() => {
    if (handleLabelClick) {
      handleLabelClick(label)
    }
  }, [handleLabelClick, label])
  // 最大值变化，判断当前值是否大于最大值，新增23/07/12，暂时不开
  // useEffect(() => {
  //   if (type === 'number') {
  //     if (maxNumber !== undefined && maxNumber < Number(value)) {
  //       onChange(maxNumber === 0 ? "" : toPrecisionStringWithType(maxNumber, precision));
  //     }
  //   }
  // }, [value, maxNumber, precision]);
  return (
    <div
      className={`x-order-input-ctr${className ? ` ${className}` : ''}${
        isFocus ? ' x-order-input-ctr-focus' : ''
      }`}
    >
      <input
        name={name}
        className="x-order-input"
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        onFocus={handleOnFocus}
        onBlur={handleOnBlur}
        disabled={disabled}
        ref={inputRef}
        {...otherProps}
      />
      {clearBtn && value && (
        <Icon name="Clear" className="x-order-input-clear" onClick={handleClear} />
      )}
      {label && (
        <label
          className={`x-order-label${handleLabelClick ? ' x-order-label-btn' : ''}`}
          onClick={handleLabel}
        >
          {label}
        </label>
      )}
      {quickBtn && (
        <div className="x-order-input-quick-ctr">
          <div
            className={`x-input-quick-btn minus${value === '' ? ' quick-btn-disabled' : ''}`}
            onClick={handleMinusByStep}
          >
            -
          </div>
          <div className="x-quick-btn-gap" />
          <div
            className={`x-input-quick-btn add${
              Number(value) === maxNumber ? ' quick-btn-disabled' : ''
            }`}
            onClick={handleAddByStep}
          >
            +
          </div>
        </div>
      )}
      {endAdornment ? endAdornment : ''}
    </div>
  )
}
