import { useCallback, useEffect, useRef, useState } from 'react'

import realtimePublic from '@/components/trade/services/ws.realtimePublic'
import { deepCopy } from '@/components/trade/utils/funcs'

export default function useUpdateTradesData(topic) {
  const showTradesListRef = useRef([])
  const [results, setResults] = useState([])
  const onSubscribe = useCallback(({ data, type }) => {
    if (type === 'snapshot') {
      showTradesListRef.current = data
    }
    if (type === 'delta') {
      data.forEach((item) => {
        showTradesListRef.current.unshift(item)
        showTradesListRef.current.pop()
      })
    }
    setResults(deepCopy(showTradesListRef.current))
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
  }, [onSubscribe, topic])
  return [results]
}
