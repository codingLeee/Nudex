import { useEffect, useState } from 'react'

const isFunction = (value) => typeof value === 'function'
const isBrowser = !!(
  typeof window !== 'undefined' &&
  window.document &&
  window.document.createElement
)
function getTargetElement(target, defaultElement) {
  if (!isBrowser) {
    return undefined
  }
  if (!target) {
    return defaultElement
  }
  let targetElement
  if (isFunction(target)) {
    targetElement = target()
  } else if ('current' in target) {
    targetElement = target.current
  } else {
    targetElement = target
  }
  return targetElement
}
function useSize(target) {
  const [state, setState] = useState()
  useEffect(() => {
    if (!window.ResizeObserver) return
    const el = getTargetElement(target)
    if (!el) {
      return
    }
    const resizeObserver = new ResizeObserver((entries) => {
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(() => {
          entries.forEach((entry) => {
            const { clientWidth, clientHeight } = entry.target
            setState({
              width: clientWidth,
              height: clientHeight,
            })
          })
        })
      } else {
        entries.forEach((entry) => {
          const { clientWidth, clientHeight } = entry.target
          setState({
            width: clientWidth,
            height: clientHeight,
          })
        })
      }
    })
    resizeObserver.observe(el)
    return () => {
      resizeObserver.disconnect()
    }
  }, [target])
  return state
}
export default useSize
