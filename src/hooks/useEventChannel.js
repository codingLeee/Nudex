import { useCallback, useRef, useEffect } from 'react'

export default function useEventChannel() {
  const channelRef = useRef(null)

  const emit = useCallback((event, data) => {
    channelRef.current.postMessage({ event, data })
  }, [])

  const on = useCallback((event, callback) => {
    const listener = (messageEvent) => {
      if (messageEvent.data.event === event) {
        callback(messageEvent.data.data)
      }
    }

    channelRef.current.addEventListener('message', listener)

    return () => {
      channelRef.current.removeEventListener('message', listener)
    }
  }, [])

  useEffect(() => {
    channelRef.current = new BroadcastChannel('nudex')

    return () => {
      channelRef.current.close()
      channelRef.current = null
    }
  }, [])

  return {
    emit,
    on,
  }
}
