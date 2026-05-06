import { useCallback, useEffect, useState } from 'react'

import realtimePublic from '@/components/trade/services/ws.realtimePublic'

export default function useUpdateInstrumentAllData(topic, dispatch) {
  const [results, setResults] = useState([])
  const onSubscribe = useCallback(({ data }) => {
    const instrumentAll = {}
    if (data && data.length) {
      data.forEach(({ s, p, pr, h, l, op, xp, to, v, fr, o, tc }) => {
        instrumentAll[s] = {
          symbol: s,
          lastPrice: Number(p),
          price24hPcnt: Number(pr),
          highPrice24h: Number(h),
          lowPrice24h: Number(l),
          oraclePrice: Number(op),
          indexPrice: Number(xp),
          turnover24h: Number(to),
          volume24h: Number(v),
          funding1h: Number(fr),
          openInterest: Number(o),
          tradeCount: Number(tc),
        }
      })
    }
    setResults(instrumentAll)
    dispatch({
      type: 'layout/updateSymbols',
      payload: instrumentAll,
    })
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
