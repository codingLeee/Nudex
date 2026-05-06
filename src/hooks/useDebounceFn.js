import { debounce } from 'lodash'
import { useEffect, useMemo, useRef } from 'react'

function useDebounceFn(fn, options) {
  const fnRef = useRef(fn)
  fnRef.current = fn
  const wait = options?.wait ?? 1000
  const debounced = useMemo(
    () =>
      debounce(
        (...args) => {
          return fnRef.current(...args)
        },
        wait,
        options,
      ),
    [],
  )
  useEffect(
    () => () => {
      debounced.cancel()
    },
    [],
  )
  return {
    run: debounced,
    cancel: debounced.cancel,
    flush: debounced.flush,
  }
}
export default useDebounceFn
