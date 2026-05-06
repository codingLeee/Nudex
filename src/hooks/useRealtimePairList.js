import { useCallback, useEffect, useState } from 'react'
import { formatUnits } from 'ethers'

import realtimePublic from '@/components/trade/services/ws.realtimePublic'
import formatPriceUI from '@/utils/pairPriceDiget'

export default function useRealtimePairList() {
  const [pairList, setPairList] = useState([])

  const onSubscribe = useCallback(({ data }) => {
    if (data) {
      const list = data.map((item) => {
        return {
          pairId: item.pairId,
          priceOriginal: item.chainPrice,
          priceShow: formatPriceUI(item.chainPrice, item.pairId, 18),
          price: +formatUnits(item.chainPrice, 18),
          chainPrice: +formatUnits(item.chainPrice, 18),
          '24hChange': +item['24hChange'],
          '24hVolume': +item['24hVolume'],
          '24hTrades': +item['24hTrades'],
          totalVolume: +item.totalVolume,
        }
      })
      setPairList(list)
    }
  }, [])

  useEffect(() => {
    realtimePublic.subscribe('pairIdList', onSubscribe)
    return () => {
      realtimePublic.unsubscribe('pairIdList', onSubscribe)
    }
  }, [onSubscribe])

  return pairList
}
