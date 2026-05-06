import { useState, useEffect, useRef } from 'react'

import { useLanguage } from '@/language'
import Icon from '@/components/public/icon'
import './style.scss'
import TokenLogo from '@/components/public/tokenLogo'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

export default function Select(options) {
  const {
    className,
    title,
    label,
    tokenType,
    handleClickSelect,
    selOptions = [],
    onChange,
    defaultOption = '',
    width = 'auto',
    isAll = true,
    placeholder = 'Select an option',
    autoWidth = false,
  } = options
  const multiLanguage = useLanguage()
  const filters = selOptions.filter((opt) => opt.id === defaultOption)
  const defaultText = filters.length ? filters[0].value : 'All'
  const defaultUrl = filters.length ? filters[0].url : ''
  const [selectText, setSelectText] = useState(defaultText)
  const [tokenUrl, setTokenUrl] = useState(defaultUrl)
  const [display, setDisplay] = useState(false)
  const inputRef = useRef(null)
  function bindBodyClick(e) {
    if (!e || !e.target) return
    if (
      e.target.parentNode === inputRef.current ||
      e.target.parentNode.parentNode === inputRef.current
    )
      return
    setDisplay(false)
  }
  // 下拉框显示隐藏控制
  const handleShowSelect = () => {
    handleClickSelect ? handleClickSelect() : setDisplay(!display)
  }
  useEffect(() => {
    if (defaultOption) {
      setSelectText(defaultText)
      setTokenUrl(defaultUrl)
    } else {
      setSelectText('')
      setTokenUrl('')
    }
  }, [defaultOption, selOptions, defaultText, defaultUrl])
  // useEffect(() => {
  //   setSelectText(defaultText)
  // }, [defaultOption, selOptions])
  // 点击下拉选项回调
  const handleSelectOption = (item) => {
    // if (option === item.id) return
    // setOption(item.id)
    setSelectText(item.value)
    // if (item.url) {
    //   setTokenUrl(item.url)
    // }
    setTokenUrl(item.url)
    if (onChange) onChange(item)
  }
  // 点击其他地方隐藏下拉框
  useEffect(() => {
    document.body.addEventListener('click', bindBodyClick, false)
    return () => {
      document.body.addEventListener('click', bindBodyClick, false)
    }
  }, [display])
  return (
    <div
      className={`c-select ${className ? className : ''} rounded-[12px]`}
      style={{ minWidth: width }}
    >
      {title && <div className="px-[10px] pt-5">{title}</div>}
      <div
        className={display ? 'click-button select-active' : 'click-button'}
        ref={inputRef}
        onClick={handleShowSelect}
      >
        <div className="txt-content">
          {tokenUrl ? (
            <div className={`img-label ${className === 'inscription' ? 'inscription-logo' : ''}`}>
              <img src={tokenUrl} alt="token " />
            </div>
          ) : (
            <div className="img-label flex items-center">
              {tokenType && selectText && (
                <TokenLogo pairId={`NUDEX_${selectText}_0/${baseTokenOriginal}`} type="small" />
              )}
            </div>
          )}
          {label ? <div className="txt-label">{label}</div> : <></>}
          <div className={`txt-value ${autoWidth ? 'auto-txt-value' : ''}`}>
            {selectText ? selectText : multiLanguage(placeholder)}
          </div>
        </div>
        <div className="txt-icon">
          <Icon name="ArrowDown" width="18" height="18" className="color-icon" />
        </div>
      </div>
      {display && (
        <div className="select-options">
          {isAll && (
            <div className="options" onClick={() => handleSelectOption({ id: '', value: 'ALL' })}>
              {multiLanguage('ALL')}
            </div>
          )}
          {selOptions.map((item, index) => (
            <div
              className="options flex gap-4 items-center"
              key={index}
              onClick={() => handleSelectOption(item)}
            >
              {item.url ? (
                <img
                  className={`w-[26px] h-[26px] rounded-full ${className === 'inscription' ? 'inscription-logo' : ''}`}
                  src={item.url}
                />
              ) : (
                <div className="flex items-center">
                  {tokenType && (
                    <TokenLogo pairId={`NUDEX_${item.value}_0/${baseTokenOriginal}`} type="small" />
                  )}
                </div>
              )}
              <span className="w-full truncate">{multiLanguage(item.value)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
