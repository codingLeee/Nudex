import { useCallback, useEffect, useState } from 'react'

import { useThrottle } from '@/components/trade/utils/hooks/throttle'

export default function usePageSize(resizeHandler) {
  const [pageWidth, setPageWidth] = useState(window.innerWidth)
  const [pageHeight, setPageHeight] = useState(window.innerHeight)
  const handleSetWidth = useCallback(() => {
    if (typeof resizeHandler === 'function') {
      resizeHandler()
    }
    setPageWidth(window.innerWidth)
    setPageHeight(window.innerHeight)
  }, [resizeHandler])
  const handleResize = useThrottle(handleSetWidth, 20)
  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [handleResize])
  return [pageWidth, pageHeight]
}
