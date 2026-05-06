import { useCallback } from 'react'

import realtimePublic from '@/components/trade/services/ws.realtimePublic'
import { fetchKlineList } from '@/apis'
import { INTERVAL_MAP } from '@/components/trade/constant'

let lastListItem = null // 后端存储不同参数请求返回相同数据列表的情况
export function useGenKlineList({
  lastCandleRef,
  lastInstrumentTopicRef,
  lastInstrumentHandleRef,
  lastCandleTopicRef,
  lastCandleHandleRef,
  klineStartTime,
}) {
  return useCallback(
    async (
      symbolInfo,
      resolution,
      from,
      to,
      onHistoryCallback,
      onErrorCallback,
      isFirstDataRequest,
    ) => {
      let end = isFirstDataRequest ? 0 : to
      // let end = isFirstDataRequest ? Math.floor(Date.now() / 1000) : to
      end = new Date(end * 1000).setSeconds(0).valueOf()
      let start = new Date(from * 1000).setSeconds(0)
      if (isFirstDataRequest) {
        lastCandleRef.current = null
        lastListItem = null
        // 取消上一行情订阅
        if (lastInstrumentTopicRef.current) {
          realtimePublic.unsubscribe(
            lastInstrumentTopicRef.current,
            lastInstrumentHandleRef.current,
          )
          lastInstrumentTopicRef.current = null
          lastInstrumentHandleRef.current = null
        }
        // 取消上一K线订阅
        if (lastCandleTopicRef.current) {
          realtimePublic.unsubscribe(lastCandleTopicRef.current, lastCandleHandleRef.current)
          lastCandleTopicRef.current = null
          lastCandleHandleRef.current = null
        }
      }
      if (start < klineStartTime) {
        start = klineStartTime
      }
      // todo 暂时关闭这个无数据的处理
      // if (end < klineStartTime) {
      //   onHistoryCallback([], {
      //     noData: true,
      //   })
      //   return
      // }
      const res = await fetchKlineList({
        end: end,
        interval: INTERVAL_MAP[resolution],
        start: start,
        pairId: symbolInfo.symbol,
      }).catch(() => {
        if (isFirstDataRequest) {
          setTimeout(() => {
            onHistoryCallback([], {
              noData: true,
            })
            onErrorCallback('Data Failed')
          })
        }
      })

      if (!res || !Object.keys(res).length) {
        onHistoryCallback([], {
          noData: true,
        })
        return
      }

      const { [symbolInfo.symbol]: data = [] } = res
      if (data.length) {
        if (data.length > 2 && data[0].time > data[1].time) {
          // 如果后端返回时间戳降序、需要反转为增序
          data.reverse()
        }
        data.forEach((item) => {
          item.time = Number(item.start)
          item.open = Number(item.open)
          item.high = Number(item.high)
          item.low = Number(item.low)
          item.close = Number(item.close)
          item.volume = Number(item.volume)
        })
      }
      setTimeout(() => {
        const lastItem = data.length ? data[data.length - 1] : null

        if (lastListItem && lastItem && lastListItem.time === lastItem.time) {
          onHistoryCallback([], {
            noData: true,
          })
        } else {
          lastListItem = lastItem
          onHistoryCallback(data, {
            noData: !data.length,
          })
        }
        if (isFirstDataRequest) {
          lastCandleRef.current = data[data.length - 1]
        }
      })
    },
    [
      klineStartTime,
      lastCandleHandleRef,
      lastCandleRef,
      lastCandleTopicRef,
      lastInstrumentHandleRef,
      lastInstrumentTopicRef,
    ],
  )
}
