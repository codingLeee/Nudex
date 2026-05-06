import React, { useEffect, useState } from 'react'
import './style.scss'
// import betaIcon from '@/assets/img/Beta.svg'
export default function NavBar(options) {
  const { list = [], currentIdx = 0, onChange, className, needIndicator = false } = options
  const barRef = React.createRef()
  const [curIdx, setCurIdx] = useState(currentIdx)
  const [curIdxChange, setCurIdxChange] = useState(false)
  const [indicatorWidth, setIndicatorWidth] = useState(null)
  const [indicatorLeft, setIndicatorLeft] = useState(null)
  const handleNavClick = (ev) => {
    const target = ev.currentTarget
    if (target.className.includes('x-nav-item') && barRef.current) {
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
    if (barRef.current && needIndicator) {
      const currentItem = barRef.current.querySelectorAll('.x-nav-item')[curIdx]
      if (currentItem) {
        setIndicatorWidth(currentItem.offsetWidth)
        setIndicatorLeft(currentItem.offsetLeft)
      }
    }
  }, [barRef, curIdx, list, needIndicator])

  useEffect(() => {
    if (curIdx !== currentIdx) {
      setCurIdx(currentIdx)
    }
  }, [curIdx, currentIdx])

  return (
    <div className={`x-nav-bar${className ? ` ${className}` : ''}`} ref={barRef}>
      {list.map((item, idx) => (
        <div
          key={typeof item === 'string' ? item : item.label}
          onClick={handleNavClick}
          className={idx === curIdx ? 'x-nav-item x-nav-item-active' : 'x-nav-item'}
        >
          {typeof item === 'string' ? item : item.label}
          {/* {item?.isBeta ? <img src={betaIcon} alt="" className="nav-beta-icon" /> : <></>} */}
        </div>
      ))}
      {needIndicator && (
        <div
          className="x-nav-indicator"
          style={{
            transitionDuration: curIdxChange ? '200ms' : '0ms',
            width: `${indicatorWidth === null ? 0 : indicatorWidth}px`,
            left: `${indicatorLeft}px`,
          }}
        />
      )}
    </div>
  )
}
