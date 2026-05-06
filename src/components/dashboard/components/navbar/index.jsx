import React, { useEffect, useState } from 'react'
import './style.scss'

export default function NavBar(options) {
  const { list = [], currentIdx = 0, onChange, className, needIndicator = false } = options
  const barRef = React.createRef()
  const [curIdx, setCurIdx] = useState(currentIdx)
  const [curIdxChange, setCurIdxChange] = useState(false)
  const [indicatorWidth, setIndicatorWidth] = useState(null)
  const [indicatorLeft, setIndicatorLeft] = useState(null)
  const handleNavClick = (ev) => {
    if (currentIdx === -1) return
    const target = ev.target
    if (target.className.includes && target.className.includes('x-nav-item') && barRef.current) {
      const itemList = Array.from(barRef.current.querySelectorAll('.x-nav-item'))
      let getIdx = -1
      itemList.some((item, idx) => {
        if (item === target) {
          getIdx = idx
          return true
        }
        return false
      })
      if (getIdx !== curIdx) {
        if (!curIdxChange) {
          setCurIdxChange(true)
        }
        setCurIdx(getIdx)
        if (onChange) {
          onChange(getIdx)
        }
      }
    }
  }
  useEffect(() => {
    if (needIndicator && barRef.current) {
      const currentItem = barRef.current.querySelectorAll('.x-nav-item')[curIdx]
      if (currentItem) {
        setIndicatorWidth(currentItem.offsetWidth)
        setIndicatorLeft(currentItem.offsetLeft)
      }
    }
    // eslint-disable-next-line
  }, [needIndicator, curIdx])

  useEffect(() => {
    setCurIdx(currentIdx)
  }, [currentIdx])
  return (
    <div
      className={`d-x-nav-bar ${className ? ` ${className}` : ''}`}
      onClick={handleNavClick}
      ref={barRef}
    >
      {list.map((item, idx) => (
        <div key={item} className={idx === curIdx ? 'x-nav-item x-nav-item-active' : 'x-nav-item'}>
          {item}
        </div>
      ))}
      {needIndicator && (
        <div
          className={`x-nav-indicator ${curIdx === -1 ? 'x-nav-no-indicator' : ''}`}
          style={{
            transitionDuration: curIdxChange ? '200ms' : '0ms',
            width: `${indicatorWidth}px`,
            left: `${indicatorLeft}px`,
          }}
        />
      )}
      {options?.children && options?.children}
    </div>
  )
}
