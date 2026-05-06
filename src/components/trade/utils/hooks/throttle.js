import { useCallback, useRef } from 'react'

export function useThrottle(fn, delay) {
  const throttleRef = useRef(null)
  const throttle = useCallback((fn, delay = 60) => {
    let timer
    let last

    return function (...argv) {
      const now = performance.now()
      if (!last || last + delay <= now) {
        last = now
        timer && clearTimeout(timer)

        fn.apply(this, argv)
      } else {
        timer && clearTimeout(timer)
        timer = setTimeout(() => {
          last = now
          timer = undefined

          fn.apply(this, argv)
        }, delay)
      }
    }
  }, [])
  return useCallback(
    (...argv) => {
      if (!throttleRef.current) {
        throttleRef.current = throttle(fn, delay)
      }
      if (typeof throttleRef.current === 'function') {
        throttleRef.current(...argv)
      }
    },
    [delay, fn, throttle],
  )
}
