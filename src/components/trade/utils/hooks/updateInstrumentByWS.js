import { useCallback, useEffect, useRef, useState } from 'react'

import realtimePublic from '@/components/trade/services/ws.realtimePublic'
import { deepCopy } from '@/components/trade/utils/funcs'

export default function useUpdateInstrumentData(topic) {
  const snapshotInfoRef = useRef({})
  const [results, setResults] = useState({})
  const onSubscribe = useCallback(({ data, type }) => {
    if (type === 'snapshot') {
      snapshotInfoRef.current = data
    }
    if (type === 'delta') {
      const keys = window.Object.keys(data)
      if (keys.length) {
        keys.forEach((key) => {
          snapshotInfoRef.current[key] = data[key]
        })
      }
    }
    setResults(deepCopy(snapshotInfoRef.current))
  }, [])
  useEffect(() => {
    if (topic) {
      realtimePublic.subscribe(topic, onSubscribe)
    }
    return () => {
      if (topic) {
        realtimePublic.unsubscribe(topic, onSubscribe)
      }
    }
  }, [topic])
  return [results]
}
