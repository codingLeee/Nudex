import { useCallback, useRef } from 'react'

import realtimePublic from '../../../../services/ws.realtimePublic'

import { WS_TOPIC_candle, WS_TOPIC_instrumentInfo } from '@/components/trade/constant'

export function useGenSubscribe({
  lastCandleRef,
  lastInstrumentTopicRef,
  lastInstrumentHandleRef,
  lastCandleTopicRef,
  lastCandleHandleRef,
  currentSymbolNameRef,
}) {
  const resetKeyRef = useRef('')
  return useCallback(
    (symbolInfo, resolution, onRealtimeCallback, subscribeUID, onResetCacheNeededCallback) => {
      const tempKey = `${symbolInfo.ticker}_ ${resolution}`
      if (resetKeyRef.current === '') {
        resetKeyRef.current = tempKey
      }
      let lastSymbolName
      if (lastCandleTopicRef.current) {
        const lastCandleTopicInfoList = lastCandleTopicRef.current.split('.')
        lastSymbolName = lastCandleTopicInfoList[lastCandleTopicInfoList.length - 1]
      }
      if (
        resetKeyRef.current !== tempKey &&
        (!lastSymbolName || lastSymbolName === symbolInfo.ticker)
      ) {
        resetKeyRef.current = tempKey
        onResetCacheNeededCallback() // 清除TV缓存逻辑，保证每次切换都能执行 取消订阅、调用接口、发起订阅 过程
      }
      const currentCandleTopic = WS_TOPIC_candle(symbolInfo.ticker, resolution)
      if (currentCandleTopic == lastCandleTopicRef.current) {
        // 已经存在订阅，但调用 onResetCacheNeededCallback 时会迅速触发数据机制，从新开始拉数据 发订阅，此时如有已有订阅，则跳过
        return
      }
      lastInstrumentTopicRef.current = WS_TOPIC_instrumentInfo(symbolInfo.ticker)
      lastCandleTopicRef.current = WS_TOPIC_candle(symbolInfo.ticker, resolution)
      lastInstrumentHandleRef.current = curryHandleInstrumentUpdate(
        onRealtimeCallback,
        lastCandleRef,
        currentSymbolNameRef,
      )
      lastCandleHandleRef.current = curryHandleCandleUpdate(onRealtimeCallback, lastCandleRef)

      // 行情订阅
      realtimePublic.subscribe(lastInstrumentTopicRef.current, lastInstrumentHandleRef.current)
      realtimePublic.subscribe(lastCandleTopicRef.current, lastCandleHandleRef.current)
    },
    [],
  )
}
export function genUnsubscribe() {}
export function forceUnsubscribe({
  lastCandleRef,
  lastInstrumentTopicRef,
  lastInstrumentHandleRef,
  lastCandleTopicRef,
  lastCandleHandleRef,
}) {
  lastCandleRef.current = null
  // 取消上一行情订阅
  if (lastInstrumentTopicRef.current) {
    realtimePublic.unsubscribe(lastInstrumentTopicRef.current, lastInstrumentHandleRef.current)
    lastInstrumentTopicRef.current = null
  }
  // 取消上一K线订阅
  if (lastCandleTopicRef.current) {
    realtimePublic.unsubscribe(lastCandleTopicRef.current, lastCandleHandleRef.current)
    lastCandleTopicRef.current = null
  }
}
// K线更新
function curryHandleCandleUpdate(onRealtimeCallback, lastCandleRef) {
  return function ({ data = [] }) {
    // if (lastCandleRef.current) {
    // console.log('--lastCandleRef.current--', lastCandleRef.current)
    // 只有当k线数据大于1，即需要更新时才 更新K线
    if (data.length > 0) {
      data.forEach((item, idx) => {
        const candle = {}
        candle.time = Number(item.start)
        candle.open = Number(item.open)
        candle.high = Number(item.high)
        candle.low = Number(item.low)
        candle.close = Number(item.close)
        candle.volume = Number(item.volume)
        onRealtimeCallback(candle)
        if (idx === data.length - 1) {
          lastCandleRef.current = candle
        }
      })
    }
    // }
  }
}
// 行情更新 最后一根K
function curryHandleInstrumentUpdate(onRealtimeCallback, lastCandleRef, currentSymbolNameRef) {
  return function ({ data = {} }) {
    const lastPrice = Number(data.lastPrice || 0)
    const lastCandle = lastCandleRef.current
    if (lastCandle && lastPrice && currentSymbolNameRef.current === data.symbol) {
      lastCandle.close = lastPrice
      if (lastCandle.high < lastPrice) {
        lastCandle.high = lastPrice
      }
      if (lastCandle.low > lastPrice) {
        lastCandle.low = lastPrice
      }
      onRealtimeCallback(lastCandle)
    }
  }
}
