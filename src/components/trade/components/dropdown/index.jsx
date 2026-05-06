import { useCallback, useMemo, useState } from 'react'

import Icon from '@/components/public/icon'
import './style.scss'

export default function Dropdown(options) {
  const {
    hiddenTri,
    className,
    iconName = 'ArrowDown',
    value,
    dataList,
    onChange,
    align = 'right',
    hoverToOpen,
    disable,
  } = options
  const [open, setOpen] = useState(false)
  const currentTxt = useMemo(() => {
    let txt
    dataList?.some((item) => {
      if (item.value === value) {
        txt = item.label
        return true
      }
      return false
    })
    return txt
  }, [value, dataList])
  const handleToggleDropdown = useCallback(() => {
    if (!disable) {
      setOpen((prevState) => !prevState)
    }
  }, [disable])
  const handleHover = useCallback(() => {
    if (hoverToOpen) {
      setOpen(true)
    }
  }, [hoverToOpen])
  const handleLeave = useCallback(() => {
    setOpen(false)
  }, [])
  const handelSetCurrent = useCallback(
    (newVal) => {
      if (value !== newVal) {
        onChange(newVal)
      }
      setOpen(false)
    },
    [onChange, value],
  )
  return (
    <div
      className={`x-dropdown${open ? ' is-open' : ''}${className ? ' ' + className : ''}${
        disable ? ' is-disable' : ''
      }`}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
    >
      <div className="x-dropdown-show-line" onClick={handleToggleDropdown}>
        <div className="current-txt">{currentTxt}</div>
        <Icon name={iconName} className="x-dropdown-icon" />
      </div>
      <div className={`x-dropdown-list-ctr align-${align}`}>
        <div className={`x-dropdown-list-inner-ctr ${hiddenTri ? '' : 'tri'}`}>
          {dataList?.map((item) => (
            <div
              className={`x-dropdown-item${value === item.value ? ' current' : ''}`}
              key={item.value}
              onClick={() => handelSetCurrent(item.value)}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
