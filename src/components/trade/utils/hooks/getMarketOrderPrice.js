import { useCallback } from 'react'

import { getMarketOrderPrice } from '@/components/trade/utils/funcs/formula'

export default function useGetMarketOrderPrice(buyList, sellList, lastPrice, scaleRate) {
  return useCallback(
    (side, orderQTY) => {
      return getMarketOrderPrice(orderQTY, side === 'LONG' ? sellList : buyList, {
        side,
        scaleRate,
        lastPrice,
      })
    },
    [buyList, sellList, lastPrice, scaleRate],
  )
}
export function getMarketOrderPriceAfterAdjust({ side, marketPrice, priceStep }) {
  return side === 'BUY' ? marketPrice * 10 : priceStep
}
