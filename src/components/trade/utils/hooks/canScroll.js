import { useCallback, useEffect, useState } from 'react'

function getCanScroll(scrollDom, direction) {
  let canScroll
  if (scrollDom) {
    if (direction === 'row') {
      canScroll = scrollDom.clientWidth + scrollDom.scrollLeft < scrollDom.scrollWidth
    } else if (direction === 'column') {
      canScroll = scrollDom.clientHeight + scrollDom.scrollTop < scrollDom.scrollHeight
    }
  }
  return canScroll
}
export default function useCanScroll(optoins) {
  const { scrollRef, direction } = optoins
  const [canScroll, setCanScroll] = useState(false)
  const handleScroll = useCallback(() => {
    setCanScroll(getCanScroll(scrollRef.current, direction))
  }, [direction, scrollRef])
  useEffect(() => {
    const scrollDom = scrollRef.current
    if (scrollDom) {
      setCanScroll(getCanScroll(scrollDom, direction))
      scrollDom.addEventListener('scroll', handleScroll)
    }
    return () => {
      if (scrollDom && scrollDom.removeEventListener) {
        scrollDom.removeEventListener('scroll', handleScroll)
      }
    }
  }, [direction, handleScroll, scrollRef])
  return [canScroll]
}
