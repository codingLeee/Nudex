import { useCallback, useEffect, useRef, useState } from 'react'

import { sortObjectArrayByKey, toPrecisionString } from '@/components/trade/utils/funcs'
import realtimePublic from '@/components/trade/services/ws.realtimePublic'
import formatPriceUI from '@/utils/pairPriceDiget'
import usePairStore from '@/models/usePairStore'

export default function useUpdateOrderBookData(topic, precision) {
  // console.log('--topic, precision--', topic, precision)
  const pairId = usePairStore((state) => state.pairId)
  const lastUpdateIdRef = useRef(0)
  const snapshotDataRef = useRef({
    buyList: new Map(),
    sellList: new Map(),
  })
  const [results, setResults] = useState({
    sellList: [],
    buyList: [],
    maxTotal: 0,
  })

  const armOrderBookResponse = useCallback(
    (data, precision, type) => {
      const { a: resSellList = [], b: resBuyList = [] } = data
      const { sellList, buyList } = snapshotDataRef.current
      const clearPriceList = []
      if (resBuyList.length) {
        resBuyList.forEach((item) => {
          buyList.set(formatPriceUI(item[0], pairId, 18, false), {
            price: formatPriceUI(item[0], pairId, 18, false),
            size: item[1],
            type,
          })
        })
        // 清除 buyList size === 0的项
        buyList.forEach((value, key) => {
          if (Number(value.size) === 0) {
            clearPriceList.push(key)
          }
        })
        if (clearPriceList.length) {
          clearPriceList.forEach((key) => {
            buyList.delete(key)
          })
        }
      }
      if (resSellList.length) {
        resSellList.forEach((item) => {
          sellList.set(formatPriceUI(item[0], pairId, 18, false), {
            price: formatPriceUI(item[0], pairId, 18, false),
            size: item[1],
            type,
          })
        })
        // 清除 sellList size === 0的项
        clearPriceList.length = 0
        sellList.forEach((value, key) => {
          if (Number(value.size) === 0) {
            clearPriceList.push(key)
          }
        })
        if (clearPriceList.length) {
          clearPriceList.forEach((key) => {
            sellList.delete(key)
          })
          clearPriceList.length = 0
        }
      }
      const { list: sellResult, total: sellTotal } = armListWithTotal(
        'sell',
        Array.from(sellList.values()),
        precision,
      )
      const { list: buyResult, total: buyTotal } = armListWithTotal(
        'buy',
        Array.from(buyList.values()),
        precision,
      )
      // console.log('--buyResult--', buyResult)
      // 返回已按价格排序的数据
      return {
        sellList: sellResult,
        buyList: buyResult,
        maxTotal: Math.max(sellTotal, buyTotal),
      }
    },
    [pairId],
  )

  const onSubscribe = useCallback(
    ({ data, type }) => {
      if (type === 'snapshot') {
        snapshotDataRef.current.buyList.clear()
        snapshotDataRef.current.sellList.clear()
        lastUpdateIdRef.current = Number(data.u)
        setResults(armOrderBookResponse(data, precision || 2, 'snapshot'))
      }
      if (type === 'delta') {
        if (lastUpdateIdRef.current !== Number(data.u) - 1) {
          // 数据丢包重新订阅
          realtimePublic.unsubscribe(topic, onSubscribe)
          realtimePublic.subscribe(topic, onSubscribe)
        } else {
          lastUpdateIdRef.current = Number(data.u)
          setResults(armOrderBookResponse(data, precision || 2, 'delta'))
        }
      }
    },
    [armOrderBookResponse, precision, topic],
  )

  useEffect(() => {
    if (topic) {
      realtimePublic.subscribe(topic, onSubscribe)
    }
    return () => {
      if (topic) {
        realtimePublic.unsubscribe(topic, onSubscribe)
      }
    }
  }, [topic, onSubscribe])

  return [results]
}

function armListWithTotal(type, list, precision) {
  const result = list.length ? sortObjectArrayByKey(list, 'price', 'up') : []
  let totalSize = 0
  if (result.length) {
    result[type === 'sell' ? 'reduce' : 'reduceRight']((total, item) => {
      total = Number(item.size) + total
      item.total = toPrecisionString(total, precision)
      totalSize = total
      return total
    }, 0)
  }
  return { list: result, total: totalSize }
}
