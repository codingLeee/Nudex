import dayjs from 'dayjs'
import { ethers } from 'ethers'

import { getPair } from '@/utils/pair'
import formatPriceUI from '@/utils/pairPriceDiget'
import { nuvo } from '@/utils/nuvo'

export const formatOrder = (order) => {
  const pair = getPair(order.pairId)
  const price = +ethers.formatUnits(order.price, pair.tokenBDecimals)
  const filledQuantity = +ethers.formatUnits(order.filledQuantity, pair.tokenADecimals)
  const quantity = +ethers.formatUnits(order.quantity, pair.tokenADecimals)

  return {
    orderId: order.orderId || order.id,
    pairId: order.pairId,
    pair: pair.pair,
    orderType: order.orderType.toLowerCase(),
    tradeType: order.tradeType.toLowerCase(),
    price: formatPriceUI(price, order.pairId, 0) + ' ' + pair.tokenB,
    filledQuantity,
    quantity,
    filledValue: nuvo.usd(nuvo.mul(filledQuantity, price)),
    value: nuvo.usd(nuvo.mul(quantity, price)),
    createTime: order.createTime,
    orderTime: order.createTime ? dayjs(order.createTime).format('YYYY-MM-DD HH:mm:ss') : '-',
    status: order.orderStatus.toLowerCase(),
  }
}
