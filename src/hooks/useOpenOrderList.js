import { useCallback, useEffect, useState, useMemo } from 'react'

import realtimePrivate from '@/components/trade/services/ws.realtimePrivate'
import { formatOrder } from '@/utils/order'
import usePairStore from '@/models/usePairStore'

export default function useOpenOrderList({ pageSize = 10, pageNum = 1, currentOnly = false }) {
  const [orderList, setOrderList] = useState([])
  const [total, setTotal] = useState(0)
  const pairId = usePairStore((state) => state.pairId)

  const topic = useMemo(() => {
    return `order.list.openOrder.${pageNum}.${pageSize}${currentOnly ? `.${pairId}` : ''}`
  }, [pageNum, pageSize, currentOnly, pairId])

  const handleSubscribe = useCallback(({ data, total }) => {
    setOrderList(data.map(formatOrder))
    setTotal(+total)
  }, [])

  useEffect(() => {
    window.__privateCostTime = performance.now()
    realtimePrivate.subscribe(topic, handleSubscribe)
    return () => {
      realtimePrivate.unsubscribe(topic, handleSubscribe)
    }
  }, [handleSubscribe, topic])

  return { orderList, total }
}
