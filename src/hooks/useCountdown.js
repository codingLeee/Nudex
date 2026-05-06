import { useState } from 'react'

import useInterval from './useInterval'
/**
 *
 * useCountdown
 * Easy way to countdown until a given endtime in intervals
 *
 * @param endTime Time to countdown
 * @param options  Countdown options
 */
function useCountdown(endTime, options = {}) {
  const { interval = 1000, onDown, onEnd } = options
  const [time, setTime] = useState(() => new Date())
  const restTime = endTime.getTime() - time.getTime()
  const count = restTime > 0 ? Math.ceil(restTime / interval) : 0
  useInterval(onTick, count ? interval : null, true)
  return count
  function onTick() {
    const newTime = new Date()
    if (newTime > endTime) {
      if (onEnd) {
        onEnd(newTime)
      }
      setTime(endTime)
      return
    }
    if (onDown) {
      onDown(restTime, newTime)
    }
    setTime(newTime)
  }
}
export default useCountdown
