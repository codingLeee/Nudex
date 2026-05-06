import bignumber from 'bignumber.js'

import {
  bigNumberModulo,
  bigNumberMultiply,
  bigNumberPlus,
  sortObjectArrayByKey,
} from '@/components/trade/utils/funcs/index'
/**
 * buy: 按价格从高到低合并
 * sell: 按价格从低到高合并
 * @param dataList
 * @param type
 * @param degree
 * @param pricePrecision
 * @param sizePrecision
 */
export function armListWithDeepDegree(dataList, type, { degree: deepDegree }) {
  const listLength = dataList.length
  const degree = Number(deepDegree)
  // 数据长度大于1
  if (listLength > 1) {
    // 按价格增序
    const sourceList =
      dataList[1].price - dataList[0].price > 0
        ? dataList
        : sortObjectArrayByKey(dataList, 'price', 'up')
    const tempMap = new Map()
    let total = 0
    // 买单从【高价格】往【低价格】累计数量，卖单从【低价格】往【高价格】累计数量
    // 买单 -> 更低的价也会成交
    // 卖单 -> 更高的价也会成交
    sourceList[type === 'buy' ? 'reduceRight' : 'reduce']((preStepPrice, item) => {
      const itemPrice = item.price
      const itemType = item.type
      if (preStepPrice) {
        //上一档价格
        /**
         * 买单 - 当前数据价格 【小于或等于 上一档位价格】 且 【大于上一档位 - degree】时 处于该档位
         * 卖单 - 当前数据价格 【小于或等于 上一档位】时 处于该档位
         */

        const isInPreStep =
          type === 'buy'
            ? bignumber(itemPrice).gte(preStepPrice)
            : bignumber(itemPrice).lte(preStepPrice)
        if (isInPreStep) {
          const stepPriceSize = tempMap.get(preStepPrice)?.size || 0
          total = bigNumberPlus(total, Number(item.size))
          tempMap.set(preStepPrice, {
            price: preStepPrice,
            size: bigNumberPlus(stepPriceSize, Number(item.size)),
            total,
            type: itemType,
          })
          return preStepPrice
        } else {
          let currentStepPrice
          if (bigNumberModulo(itemPrice, degree)) {
            // 如果 不能够整除degree
            const flag = Math.ceil(
              (type === 'buy' ? preStepPrice - itemPrice : itemPrice - preStepPrice) / degree,
            )
            currentStepPrice = bigNumberPlus(
              preStepPrice,
              (type === 'buy' ? -1 : 1) * bigNumberMultiply(degree, flag),
            )
          } else {
            // 如果能够整除degree 则档位值 直接 赋值当前值
            currentStepPrice = itemPrice
          }
          const stepPriceSize = tempMap.get(currentStepPrice)?.size || 0
          total = bigNumberPlus(total, Number(item.size))
          tempMap.set(currentStepPrice, {
            price: currentStepPrice,
            size: bigNumberPlus(stepPriceSize, Number(item.size)),
            total,
            type: itemType,
          })
          return currentStepPrice
        }
      } else {
        /**
         * 第一次进入，按照degree 重置第一项价格，
         * eg: degree = 1000; list[0].price = 29100;
         * side = 'buy' => 重置结果为：第一项价格为 30000
         * side = 'sell' => 重置结果为：第一项价格为 29000
         */
        const price = new bignumber(item.price)
          .multipliedBy(new bignumber(1).div(new bignumber(deepDegree)))
          .integerValue(type === 'buy' ? bignumber.ROUND_FLOOR : bignumber.ROUND_CEIL)
          .multipliedBy(new bignumber(deepDegree))
          .toFixed()

        total = Number(item.size)
        tempMap.set(price, {
          price,
          size: Number(item.size),
          total,
          type: itemType,
        })
        return price
      }
    }, 0)

    return [...tempMap.values()]
  }
  return dataList
}
export function getInitialMarginRateByStep(
  value,
  {
    baselinePositionValue,
    initialMarginRate,
    incrementalPositionValue,
    incrementalInitialMarginRate,
  },
) {
  return value <= baselinePositionValue
    ? initialMarginRate
    : bigNumberPlus(
        initialMarginRate,
        bigNumberMultiply(
          Math.ceil((value - baselinePositionValue) / incrementalPositionValue),
          incrementalInitialMarginRate,
        ),
      )
}
/**
 * 获取当前梯度初始保证金率下的最大仓位价值
 * @param currentInitialMarginRate
 * @param baselinePositionValue
 * @param initialMarginRate
 * @param incrementalPositionValue
 * @param incrementalInitialMarginRate
 * @returns {number}
 */
export function getMaxPositionValueByStep(
  currentInitialMarginRate,
  {
    baselinePositionValue,
    initialMarginRate,
    incrementalPositionValue,
    incrementalInitialMarginRate,
  },
) {
  const firstLevelValue = bigNumberPlus(baselinePositionValue, incrementalPositionValue)
  return currentInitialMarginRate <= initialMarginRate
    ? firstLevelValue
    : bigNumberPlus(
        firstLevelValue,
        bigNumberMultiply(
          Math.round((currentInitialMarginRate - initialMarginRate) / incrementalInitialMarginRate),
          incrementalPositionValue,
        ),
      )
}
/**
 * 订单损失
 * @param side
 * @param orderPrice
 * @param oraclePrice
 * @param orderQty
 * @returns {number}
 */
export function getOrderLoss(side, { orderPrice, oraclePrice, orderQty }) {
  // a. 多：Order Price> Oracle Price，会产生订单损失
  // Order loss = QTY × Order Price - QTY × Oracle Price
  // b. 空： Order Price< Oracle Price，会产生订单损失
  // Order loss = QTY × Oracle Price - QTY × Order Price
  // c. 其余情形Order Loss=0
  return side === 'buy'
    ? orderPrice > oraclePrice
      ? bigNumberMultiply(bigNumberPlus(orderPrice, -oraclePrice), orderQty)
      : 0
    : oraclePrice > orderPrice
      ? bigNumberMultiply(bigNumberPlus(oraclePrice, -orderPrice), orderQty)
      : 0
}
/**
 * 获取通一方向（买单 或 卖单）订单列表总保证金
 * @param type
 * @param orderList
 * @param oraclePrice
 * @returns {Object}
 */
export function getOrderListMargin(type, orderList, oraclePrice) {
  return orderList.reduce((totalMargin, order) => {
    // 订单保证金时，新增订单损失 orderLoss (8.1)
    const orderLoss = getOrderLoss(type, {
      orderPrice: Number(order.price),
      oraclePrice: Number(oraclePrice),
      orderQty: order.remainingSize,
    })
    const tempMargin = bigNumberMultiply(order.price, order.remainingSize, order.newRate)
    return bigNumberPlus(totalMargin, tempMargin, orderLoss)
  }, 0)
}
export function getPositionsMarginByCustomMarginRate(
  currentSymbol,
  symbols,
  positionList,
  customMarginRate,
) {
  let tempTotalPositionsInitialMargin = 0
  let tempCustomInitialMarginRateMap = {}
  const tempPositions = []
  if (positionList.length) {
    positionList.forEach((position) => {
      tempCustomInitialMarginRateMap[position.symbol] =
        Number(position.customInitialMarginRate) || 0
      if (Number(position.size)) {
        // 清除 size为零的仓位
        tempPositions.push(position)
      }
    })
  }
  if (tempPositions.length) {
    tempPositions.forEach((position) => {
      const {
        oraclePrice,
        baselinePositionValue,
        initialMarginRate,
        incrementalPositionValue,
        incrementalInitialMarginRate,
      } = symbols[position.symbol] || {}
      const { size, entryPrice } = position
      const stepInitialMarginRateByFormula = getInitialMarginRateByStep(size * oraclePrice, {
        baselinePositionValue: Number(baselinePositionValue),
        initialMarginRate: Number(initialMarginRate),
        incrementalPositionValue: Number(incrementalPositionValue),
        incrementalInitialMarginRate: Number(incrementalInitialMarginRate),
      })
      // 梯度保证金 取 计算梯度值 与 用户设置梯度值中 较大值
      const stepInitialMarginRate = Math.max(
        stepInitialMarginRateByFormula,
        position.customInitialMarginRate || 0,
      )
      // 总仓位保证金 正值相加
      tempTotalPositionsInitialMargin = bigNumberPlus(
        tempTotalPositionsInitialMargin,
        bigNumberMultiply(
          size,
          entryPrice,
          position.symbol === currentSymbol ? customMarginRate : stepInitialMarginRate,
        ),
      )
    })
  }
  return tempTotalPositionsInitialMargin
}
/**
 * 使用用户调整杠杆 获取订单保证金
 * @param currentSymbol
 * @param symbols
 * @param positionList
 * @param sourceOrderList
 * @param customMarginRate
 * @param takerRate
 */
export function getOrdersMarginByCustomMarginRate(
  currentSymbol,
  symbols,
  positionList,
  sourceOrderList,
  customMarginRate,
  takerRate,
) {
  let tempTotalOrdersInitialMargin = 0
  const orderList = JSON.parse(JSON.stringify(sourceOrderList))
  if (orderList.length) {
    const tempSymbolOrdersMap = {}
    // 筛选可展示状态订单
    const showStatusList = ['PENDING', 'OPEN', 'UNTRIGGERED', 'CANCELING']
    orderList.forEach((item) => {
      if (showStatusList.includes(item.status)) {
        // 提取相同币对订单
        if (tempSymbolOrdersMap[item.symbol]) {
          tempSymbolOrdersMap[item.symbol].push(item)
        } else {
          tempSymbolOrdersMap[item.symbol] = []
          tempSymbolOrdersMap[item.symbol].push(item)
        }
      }
    })
    // 保证金逻辑
    const orderSymbolList = window.Object.keys(tempSymbolOrdersMap)
    if (orderSymbolList.length) {
      orderSymbolList.forEach((symbol) => {
        // 获取币对初始保证金信息
        const {
          oraclePrice,
          baselinePositionValue,
          initialMarginRate,
          incrementalPositionValue,
          incrementalInitialMarginRate,
        } = symbols[symbol] || {}
        // step1: 计算某币对的仓位价值，单向单仓（只有一个仓位、只有一个方向）
        let positionValue = 0 // 相同币对仓位价值
        let positionSize = 0 // 相同币对仓位数量
        let positionSide
        // 遍历相同币对仓位
        if (positionList.length) {
          // 获取相同币对仓位
          let sameSymbolPosition = null
          positionList.some((position) => {
            if (position.symbol === symbol) {
              sameSymbolPosition = position
              return true
            }
            return false
          })
          if (sameSymbolPosition) {
            positionValue = bigNumberMultiply(oraclePrice, Number(sameSymbolPosition.size))

            positionSize = Number(sameSymbolPosition.size)

            positionSide = sameSymbolPosition.side
          }
        }
        // step2: 时间戳升序排列某币对的订单， 梯度计算保证金率 -> 获取累加订单保证金，过滤条件单（条件单不计算保证金）
        let symbolOrderList = []
        let symbolConditionalList = []
        const sameSymbolList = tempSymbolOrdersMap[symbol]
        if (sameSymbolList && sameSymbolList.length) {
          sameSymbolList.forEach((order) => {
            order.status !== 'UNTRIGGERED'
              ? symbolOrderList.push(order)
              : symbolConditionalList.push(order)
          })
        }
        if (symbolOrderList.length) {
          symbolOrderList = sortObjectArrayByKey(symbolOrderList, 'createdAt', 'up')
          let sameSymbolBuyList = []
          let sameSymbolSellList = []
          // step3: 累加订单价值，计算每一个订单的初始保证金，筛选 买、买订单列表
          symbolOrderList.reduce((totalOrderValue, order) => {
            const currentOrderValue = totalOrderValue + oraclePrice * order.remainingSize
            const stepInitialMarginRate = getInitialMarginRateByStep(currentOrderValue, {
              baselinePositionValue: Number(baselinePositionValue),
              initialMarginRate: Number(initialMarginRate),
              incrementalPositionValue: Number(incrementalPositionValue),
              incrementalInitialMarginRate: Number(incrementalInitialMarginRate),
            })
            // step4: 为订单增加计算费率，费率为：IMR + takerRate
            /* ****************** customMarginRate ******************* */
            order.newRate = bigNumberPlus(
              currentSymbol === order.symbol ? customMarginRate : stepInitialMarginRate,
              takerRate,
            )
            // step5: 分离买单、卖单列表
            order.side === 'BUY' ? sameSymbolBuyList.push(order) : sameSymbolSellList.push(order)
            return currentOrderValue
          }, positionValue)
          // step6: 买单 卖单按价格排序
          if (sameSymbolBuyList.length) {
            sameSymbolBuyList = sortObjectArrayByKey(sameSymbolBuyList, 'price', 'up')
          }
          if (sameSymbolSellList.length) {
            sameSymbolSellList = sortObjectArrayByKey(sameSymbolSellList, 'price', 'up')
          }
          // step7: 根据仓位、买单卖单 对冲保证金
          if (positionSize) {
            // step7-1: 有仓位
            if (positionSide === 'LONG') {
              //step7-1-1: 有多仓、对冲卖单列表
              if (sameSymbolSellList.length) {
                //step7-1-1-1: 有卖单列表
                let countSize = 0
                let matchIdx = -1
                let remainingOrderSize = 0
                let remainingOrderPrice = 0
                let remainingOrderRate = 0
                sameSymbolSellList.some((order, idx) => {
                  // position 5,   1 5,6
                  countSize = bigNumberPlus(countSize, Number(order.remainingSize))
                  if (countSize >= positionSize) {
                    matchIdx = idx // 记录匹配到的累计数量比较时达到 数量大于反向仓位数量的 订单的索引位置
                    remainingOrderSize = countSize - positionSize // 记录满足条件时 该订单对冲后的剩余数量
                    remainingOrderPrice = order.price
                    remainingOrderRate = order.newRate
                    return true
                  }
                  return false
                })
                if (
                  matchIdx === -1 ||
                  (matchIdx === sameSymbolSellList.length - 1 && remainingOrderSize === 0)
                ) {
                  // 仓位数量 大于 卖单总数量, 或者刚好匹配 卖单单最后一条 且没有余量要对冲，直接计算买单
                  const buyListMargin = getOrderListMargin('buy', sameSymbolBuyList, oraclePrice)
                  tempTotalOrdersInitialMargin = bigNumberPlus(
                    tempTotalOrdersInitialMargin,
                    buyListMargin,
                  )
                } else {
                  const newRemainSellList = [
                    {
                      remainingSize: remainingOrderSize,
                      price: remainingOrderPrice,
                      newRate: remainingOrderRate,
                    },
                  ].concat(sameSymbolSellList.slice(matchIdx + 1))
                  const buyListMargin = getOrderListMargin('buy', sameSymbolBuyList, oraclePrice)
                  const sellListMargin = getOrderListMargin('sell', newRemainSellList, oraclePrice)
                  tempTotalOrdersInitialMargin = bigNumberPlus(
                    tempTotalOrdersInitialMargin,
                    Math.max(buyListMargin, sellListMargin),
                  )
                }
              } else {
                //step7-1-1-2: 无卖单列表，直接计算买单列表保证金
                const buyListMargin = getOrderListMargin('buy', sameSymbolBuyList, oraclePrice)
                tempTotalOrdersInitialMargin = bigNumberPlus(
                  tempTotalOrdersInitialMargin,
                  buyListMargin,
                )
              }
            } else {
              //step7-1-2: 有空仓、对冲买单列表
              if (sameSymbolBuyList.length) {
                //step7-1-2-1: 有买单列表
                let countSize = 0
                let matchIdx = -1
                let remainingOrderSize = 0
                let remainingOrderPrice = 0
                let remainingOrderRate = 0
                sameSymbolBuyList.some((order, index) => {
                  countSize = bigNumberPlus(countSize, Number(order.remainingSize))
                  if (countSize >= positionSize) {
                    matchIdx = index // 记录匹配到的累计数量比较时达到 数量大于反向仓位数量的 订单的索引位置
                    remainingOrderSize = countSize - positionSize // 记录满足条件是 该订单对冲后的剩余数量
                    remainingOrderPrice = order.price
                    remainingOrderRate = order.newRate
                    return true
                  }
                  return false
                })
                if (
                  matchIdx === -1 ||
                  (matchIdx === sameSymbolBuyList.length - 1 && remainingOrderSize === 0)
                ) {
                  // 仓位数量 大于 买单总数量, 或者刚好匹配 买单最后一条 且没有余量要对冲，直接计算卖单
                  const sellListMargin = getOrderListMargin('sell', sameSymbolSellList, oraclePrice)
                  tempTotalOrdersInitialMargin = bigNumberPlus(
                    tempTotalOrdersInitialMargin,
                    sellListMargin,
                  )
                } else {
                  const newRemainBuyList = [
                    {
                      remainingSize: remainingOrderSize,
                      price: remainingOrderPrice,
                      newRate: remainingOrderRate,
                    },
                  ].concat(sameSymbolBuyList.slice(matchIdx + 1))
                  const buyListMargin = getOrderListMargin('buy', newRemainBuyList, oraclePrice)
                  const sellListMargin = getOrderListMargin('sell', sameSymbolSellList, oraclePrice)
                  tempTotalOrdersInitialMargin = bigNumberPlus(
                    tempTotalOrdersInitialMargin,
                    Math.max(buyListMargin, sellListMargin),
                  )
                }
              } else {
                //step7-1-2-2: 无买单列表，直接计算卖单列表保证金
                const sellListMargin = getOrderListMargin('sell', sameSymbolSellList, oraclePrice)
                tempTotalOrdersInitialMargin = bigNumberPlus(
                  tempTotalOrdersInitialMargin,
                  sellListMargin,
                )
              }
            }
          } else {
            // step7-2: 没有仓位，比较买、卖列表保证金，取最大值
            const buyListMargin = getOrderListMargin('buy', sameSymbolBuyList, oraclePrice)
            const sellListMargin = getOrderListMargin('sell', sameSymbolSellList, oraclePrice)
            tempTotalOrdersInitialMargin = bigNumberPlus(
              tempTotalOrdersInitialMargin,
              Math.max(buyListMargin, sellListMargin),
            )
          }
        }
      })
    }
  }
  return tempTotalOrdersInitialMargin
}
function getComparePrice(side, price, edgePrice) {
  return Math[side === 'LONG' ? 'min' : 'max'](price, edgePrice)
}
export function getMarketOrderPrice(orderQTY, list, { side, scaleRate, lastPrice }) {
  const maxPrice = bigNumberMultiply(
    bigNumberPlus(1, side === 'LONG' ? scaleRate : -scaleRate),
    lastPrice,
  )
  let availablePrice = maxPrice
  const listLen = list.length
  if (listLen) {
    const rankList =
      listLen > 1 ? sortObjectArrayByKey(list, 'price', side === 'LONG' ? 'up' : 'down') : list
    let availableIdx = -1
    const maxIdx = listLen - 1
    let armIdx
    rankList.some((order, idx) => {
      if (Number(order.total) >= orderQTY) {
        availableIdx = idx
        return true
      }
      return false
    })
    switch (true) {
      case availableIdx === -1:
        availablePrice = maxPrice
        break
      case availableIdx < 5:
        armIdx = availableIdx + 5
        availablePrice = getComparePrice(
          side,
          Number(rankList[armIdx < maxIdx ? armIdx : maxIdx].price),
          maxPrice,
        )
        break
      case availableIdx < 10:
        armIdx = availableIdx + 6
        availablePrice = getComparePrice(
          side,
          Number(rankList[armIdx < maxIdx ? armIdx : maxIdx].price),
          maxPrice,
        )
        break
      case availableIdx < 25:
        armIdx = availableIdx + 7
        availablePrice = getComparePrice(
          side,
          Number(rankList[armIdx < maxIdx ? armIdx : maxIdx].price),
          maxPrice,
        )
        break
      default:
        availableIdx = maxPrice
    }
  }
  return availablePrice
}
/***************************************************************/
