import { useCallback, useEffect, useRef } from 'react'

export function useVisibilityChange({ duration, handleShow, handleHide }) {
  const durationRef = useRef(0)
  const hideTimer = useRef(null)
  const handleVisibilityChange = useCallback(() => {
    if (document.hidden) {
      durationRef.current = Date.now()
      if (duration && handleHide) {
        if (hideTimer.current) {
          clearTimeout(hideTimer.current)
        }
        hideTimer.current = setTimeout(() => {
          handleHide()
          hideTimer.current = null
        }, duration * 1000)
      },
    } else {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current)
      }
      if (!duration || Math.ceil((Date.now() - durationRef.current) / 1000) >= duration) {
        handleShow()
      }
    }
  }, [duration, handleShow, handleHide])
  useEffect(() => {
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [handleVisibilityChange])
}
