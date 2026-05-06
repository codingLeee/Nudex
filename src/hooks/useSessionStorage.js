import { useCallback, useState, useRef, useLayoutEffect } from 'react'

const noop = () => {}
const isBrowser = typeof window !== 'undefined'
const useSessionStorage = (key, initialValue, options) => {
  if (!isBrowser) {
    return [initialValue, noop, noop]
  }
  if (!key) {
    throw new Error('useSessionStorage key may not be falsy')
  }
  const deserializer = options
    ? options.raw
      ? (value) => value
      : options.deserializer
    : JSON.parse
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const initializer = useRef((key) => {
    try {
      const serializer = options ? (options.raw ? String : options.serializer) : JSON.stringify
      const sessionStorageValue = sessionStorage.getItem(key)
      if (sessionStorageValue !== null) {
        return deserializer(sessionStorageValue)
      } else {
        initialValue && sessionStorage.setItem(key, serializer(initialValue))
        return initialValue
      }
    } catch {
      // If user is in private mode or has storage restriction
      // sessionStorage can throw. JSON.parse and JSON.stringify
      // can throw, too.
      return initialValue
    }
  })
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [state, setState] = useState(() => initializer.current(key))
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useLayoutEffect(() => setState(initializer.current(key)), [key])
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const set = useCallback(
    (valOrFunc) => {
      try {
        const newState = typeof valOrFunc === 'function' ? valOrFunc(state) : valOrFunc
        if (typeof newState === 'undefined') return
        let value
        if (options)
          if (options.raw)
            if (typeof newState === 'string') value = newState
            else value = JSON.stringify(newState)
          else if (options.serializer) value = options.serializer(newState)
          else value = JSON.stringify(newState)
        else value = JSON.stringify(newState)
        sessionStorage.setItem(key, value)
        setState(deserializer(value))
      } catch {
        // If user is in private mode or has storage restriction
        // sessionStorage can throw. Also JSON.stringify can throw.
      }
    },
    [deserializer, key, options, state],
  )
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const remove = useCallback(() => {
    try {
      sessionStorage.removeItem(key)
      setState(undefined)
    } catch {
      // If user is in private mode or has storage restriction
      // sessionStorage can throw.
    }
  }, [key, setState])
  return [state, set, remove]
}
export default useSessionStorage
