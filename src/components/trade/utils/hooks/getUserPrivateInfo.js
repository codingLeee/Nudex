import { useCallback, useMemo, useRef, useState } from 'react'

import {
  getInitialMarginRateByStep,
  getOrderListMargin,
} from '@/components/trade/utils/funcs/formula'
import {
  bigNumberMultiply,
  bigNumberPlus,
  sortObjectArrayByKey,
} from '@/components/trade/utils/funcs'
import { CONST_conditionalOrderType } from '@/components/trade/constant'
/********************* 公式 *****************************
 *
 * + 总资产 = 钱包余额 + 仓位总价值
 * + 可用余额 = 总资产 - 仓位总起始保证金 - 订单总起始保证金 - 提现处理中资产 - 转出处理中资产
 *
 * 1) 仓位总价值: //代入正负值累计, 多 - 正, 空 - 负
 *    totalPositionsValue = Σ(position.oraclePrice * position.size * (position.side === 'LONG' ? 1 : -1));
 *
 * 2) 仓位总起始保证金: // 绝对值累计 , PS: 2022-07-23 oraclePrice 修改为 entryPrice
 *    totalPositionsInitialMargin = Σ abs(position.entryPrice * position.size * initialMarginRate);
 *      * initialMarginRate 梯度值 按当前币对 【仓位价值】 所处保证金档位对应初始保证金值（当前一个币对只有一个仓位 - 单仓模式）;
 *
 * 3) 订单总起始保证金: // 绝对值累计 PS: 2022-07-23 order.oraclePrice 修改为 order.price (订单价格）并补充 takerRate
 *    totalOrdersInitialMargin = Σabs(order.price * order.remainingSize * (initialMarginRate + takerRate);
 *      * remainingSize = totalSize - filledSize;
 *      * initialMarginRate 梯度值 当前币对已有仓位对应价值 + 当前订单未完成订单数量对应价值 所处的档位对应初始保证金;
 *        先将order列表按时间增序排列
 *        position -> posValue
 *        order1   -> orderRelativeValue1 = unfilledValue1 + posValue -> 所处档位对应保证金率 orderRate1
 *        order2   -> orderRelativeValue2 = orderRelativeValue1 + unfilledValue2 -> 所处档位对应保证金率 orderRate2
 *        order3   -> orderRelativeValue3 = orderRelativeValue2 + unfilledValue3 -> 所处档位对应保证金率 orderRate3
 *
 *      eg:
 *        initialMargin = 0.3
 *        initialValue = 2000
 *        stepMargin = 0.05
 *        stepValue  = 1000
 *
 *        2500 => 0.3
 *        3500 => 0.35
 *        4500 => 0.3 +  Math.floor((4500 - 2000) / 1000) * 0.05 => 0.4
 *
 *      公式:
 *      valueN = valueN <= initialValue ? initialMargin :
 *            initialMargin + Math.floor((valueN - initialValue) / stepValue) * stepMargin
 *
 *
 ********************* 公式 *****************************
 */
export default function useGetUserPrivateInfo({
  takerRate,
  symbols,
  balance,
  bonus,
  freezingAmount,
  positions,
  orderList,
  filledList,
  closePnLList,
  deleveragesRef,
}) {
  const defaultArrayRef = useRef([])
  const armWithBaseInfo = useCallback(
    (list) => {
      if (list.length) {
        list.forEach((item) => {
          if (!item.sizePrecision) {
            const {
              sizePrecision,
              pricePrecision,
              lastPrice,
              baseCoinPrecision,
              indexPrice,
              oraclePrice,
              baseCoinRealPrecision,
              priceStep,
              currentCoin,
            } = symbols[item.symbol] || {}
            item.sizePrecision = sizePrecision
            item.pricePrecision = pricePrecision
            item.baseCoinPrecision = baseCoinPrecision
            item.lastPrice = lastPrice
            item.indexPrice = indexPrice
            item.oraclePrice = oraclePrice
            item.priceStep = priceStep
            item.baseCoinRealPrecision = baseCoinRealPrecision
            item.currentCoin = currentCoin
          }
        })
      }
      return list
    },
    [symbols],
  )
  const [totalPositionsValue, setTotalPositionsValue] = useState(0) // 仓位总价值
  const [totalPositionsInitialMargin, setTotalPositionsInitialMargin] = useState(0) // 仓位总起始保证金
  const [totalPositionsMaintenanceMargin, setTotalPositionsMaintenanceMargin] = useState(0) // 仓位总起维持始保证金
  const [totalOrdersInitialMargin, setTotalOrdersInitialMargin] = useState(0) // 订单总起始保证金
  const [customInitialMarginRateMap, setCustomInitialMarginRateMap] = useState({})
  // 可展示持仓
  const armPositions = useMemo(() => {
    let tempTotalPositionsValue = 0
    let tempTotalPositionsInitialMargin = 0
    let tempMaintenanceMargin = 0 // 总维持保证金
    let tempCustomInitialMarginRateMap = {}
    const tempPositions = []
    positions.forEach((position) => {
      tempCustomInitialMarginRateMap[position.symbol] = Number(position.customImr) || 0
      if (Number(position.size)) {
        // 清除 size为零的仓位
        tempPositions.push(position)
      }
    })
    setCustomInitialMarginRateMap(tempCustomInitialMarginRateMap)
    if (tempPositions.length) {
      tempPositions.forEach((position) => {
        const {
          baseCoin,
          baseCoinPrecision,
          baseCoinRealPrecision,
          pricePrecision,
          sizePrecision,
          priceStep,
          sizeStep,
          oraclePrice,
          indexPrice,
          maintenanceMarginRate,
          lastPrice,
          baselinePositionValue,
          initialMarginRate,
          incrementalPositionValue,
          incrementalInitialMarginRate,
          incrementalMaintenanceMarginRate,
          maxMaintenanceMarginRate,
          currentCoin,
          currentCoinIcon,
          maxMarketPriceRange,
        } = symbols[position.symbol] || {}
        const { side, size, entryPrice } = position
        const stepInitialMarginRateByFormula = getInitialMarginRateByStep(
          bigNumberMultiply(size, oraclePrice),
          {
            baselinePositionValue: Number(baselinePositionValue),
            initialMarginRate: Number(initialMarginRate),
            incrementalPositionValue: Number(incrementalPositionValue),
            incrementalInitialMarginRate: Number(incrementalInitialMarginRate),
          },
        )
        // 梯度保证金 取 计算梯度值 与 用户设置梯度值中 较大值
        const stepInitialMarginRate = Math.max(
          stepInitialMarginRateByFormula,
          position.customImr || 0,
        )
        let stepMaintenanceMarginRate =
          getInitialMarginRateByStep(bigNumberMultiply(size, oraclePrice), {
            baselinePositionValue: Number(baselinePositionValue),
            initialMarginRate: Number(maintenanceMarginRate),
            incrementalPositionValue: Number(incrementalPositionValue),
            incrementalInitialMarginRate: Number(incrementalMaintenanceMarginRate),
          }) || Number(maintenanceMarginRate)
        // 超过最大维持保证金率
        if (stepMaintenanceMarginRate > Number(maxMaintenanceMarginRate)) {
          stepMaintenanceMarginRate = Number(maxMaintenanceMarginRate)
        }
        position.baseCoin = baseCoin
        position.baseCoinPrecision = baseCoinPrecision
        position.baseCoinRealPrecision = baseCoinRealPrecision
        position.pricePrecision = pricePrecision
        position.priceStep = priceStep
        position.sizePrecision = sizePrecision
        position.sizeStep = sizeStep
        position.lastPrice = lastPrice
        position.currentCoin = currentCoin
        position.currentBaseCoin = currentCoinIcon
        position.maxMarketPriceRange = maxMarketPriceRange
        position.initialMarginRate = initialMarginRate
        // 梯度初始保证金率
        position.stepInitialMarginRate = stepInitialMarginRateByFormula
        position.crossLevel = 1 / stepInitialMarginRate
        // 预言机价格
        position.oraclePrice = oraclePrice
        position.indexPrice = indexPrice
        // 维持保证金率 修改为梯度值 清算强平
        position.maintenanceMarginRate = stepMaintenanceMarginRate
        // 仓位保证金 = 仓位数量 × 入场价格 × 初始保证金率(梯度)
        position.positionMargin = bigNumberMultiply(size, entryPrice, stepInitialMarginRate)
        // 维持保证金 = 仓位数量 × 预言机价格 × 维持保证金率
        position.maintenanceMargin = bigNumberMultiply(size, oraclePrice, stepMaintenanceMarginRate)
        // 未结盈亏 =  多：数量 x (lastPrice-入场价格） 空：数量 x (入场价格- lastPrice)
        position.unrealisedPnl = bigNumberMultiply(
          size,
          side === 'LONG' ? lastPrice - entryPrice : entryPrice - lastPrice,
        )
        // 未结盈亏率 = (未结盈亏 / (开仓价值 * 初始保证金率)) x 100%
        position.unrealisedPnlRate = bigNumberMultiply(
          position.unrealisedPnl,
          1 / bigNumberMultiply(position.entryPrice, size, stepInitialMarginRate),
        )
        position.adlCount = deleveragesRef.current[position.symbol + position.side] || 1
        // 总仓位价值 side === 'LONG' ? 正值 : 负值
        tempTotalPositionsValue = bigNumberPlus(
          tempTotalPositionsValue,
          bigNumberMultiply(size, oraclePrice) * (side === 'LONG' ? 1 : -1),
        ) // 多仓为正 空仓为负值
        // 总仓位保证金 正值相加
        tempTotalPositionsInitialMargin = bigNumberPlus(
          tempTotalPositionsInitialMargin,
          bigNumberMultiply(size, position.entryPrice, stepInitialMarginRate),
        )
        tempMaintenanceMargin += position.maintenanceMargin
      })
    }
    setTotalPositionsValue(tempTotalPositionsValue)
    setTotalPositionsInitialMargin(tempTotalPositionsInitialMargin)
    setTotalPositionsMaintenanceMargin(tempMaintenanceMargin)
    return tempPositions
  }, [deleveragesRef, positions, symbols])
  // 可展示订单
  const armOrders = useMemo(() => {
    let tempOrders = []
    let tempTotalOrdersInitialMargin = 0 // 总订单初始保证金
    const tempSymbolOrdersMap = {}
    if (orderList.length) {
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
          if (armPositions.length) {
            // 获取相同币对仓位
            let sameSymbolPosition = null
            armPositions.some((position) => {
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
              const currentOrderValue = bigNumberPlus(
                totalOrderValue,
                bigNumberMultiply(oraclePrice, order.remainingSize),
              )
              const stepInitialMarginRateByFormula = getInitialMarginRateByStep(currentOrderValue, {
                baselinePositionValue: Number(baselinePositionValue),
                initialMarginRate: Number(initialMarginRate),
                incrementalPositionValue: Number(incrementalPositionValue),
                incrementalInitialMarginRate: Number(incrementalInitialMarginRate),
              })
              const stepInitialMarginRate = Math.max(
                stepInitialMarginRateByFormula,
                customInitialMarginRateMap[order.symbol] || 0,
              )
              // step4: 为订单增加计算费率，费率为：IMR + takerRate
              order.newRate = bigNumberPlus(stepInitialMarginRate, takerRate)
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
                    const sellListMargin = getOrderListMargin(
                      'sell',
                      newRemainSellList,
                      oraclePrice,
                    )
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
                    const sellListMargin = getOrderListMargin(
                      'sell',
                      sameSymbolSellList,
                      oraclePrice,
                    )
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
                    const sellListMargin = getOrderListMargin(
                      'sell',
                      sameSymbolSellList,
                      oraclePrice,
                    )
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
          // 重新整理订单列表
          tempOrders = tempOrders.concat(symbolOrderList).concat(symbolConditionalList)
        })
        tempOrders = sortObjectArrayByKey(tempOrders, 'createdAt', 'down')
      }
    }
    setTotalOrdersInitialMargin(tempTotalOrdersInitialMargin)
    // 全量订单表，含多币对
    return tempOrders
  }, [orderList, symbols, armPositions, customInitialMarginRateMap, takerRate])
  const armShowOrders = useMemo(() => {
    const listObj = {
      armActives: [],
      armConditionals: [],
      armTpOSls: [],
    }
    if (armOrders.length) {
      // 条件单 'UNTRIGGERED'状态 的 CONST_conditionalOrderType类型
      armWithBaseInfo(armOrders).forEach((order) => {
        if (CONST_conditionalOrderType.includes(order.type) && order.status === 'UNTRIGGERED') {
          listObj[order.isPositionTpsl ? 'armTpOSls' : 'armConditionals'].push(order)
        } else {
          listObj['armActives'].push(order)
        }
      })
    }
    return listObj
  }, [armOrders, armWithBaseInfo])
  // 可展示已成交
  const armFilled = useMemo(() => {
    const tempList = []
    if (filledList.length && orderList.length) {
      armWithBaseInfo(filledList).forEach((item) => {
        orderList.some((order) => {
          if (item.orderId === order.id) {
            item.total = order.size
            item.orderPrice = order.price
            item.orderType = order.type
            item.isPositionTpsl = order.isPositionTpsl
            tempList.push(item)
            return true
          }
        })
      })
    }
    return sortObjectArrayByKey(tempList, 'createdAt', 'down')
  }, [armWithBaseInfo, filledList, orderList])
  const armClosePnLList = useMemo(() => {
    return armWithBaseInfo(sortObjectArrayByKey(closePnLList, 'createdAt', 'down'))
  }, [closePnLList, armWithBaseInfo])
  // 交易历史
  const armTradeHistory = useMemo(() => {
    return armWithBaseInfo(sortObjectArrayByKey(orderList, 'createdAt', 'down'))
  }, [armWithBaseInfo, orderList])
  // 总资产
  const totalAssets = useMemo(() => {
    return bigNumberPlus(Number(balance), totalPositionsValue, -freezingAmount)
  }, [balance, totalPositionsValue, freezingAmount])
  // 可用余额
  const availableBalance = useMemo(() => {
    return bigNumberPlus(totalAssets, -totalPositionsInitialMargin, -totalOrdersInitialMargin)
  }, [totalAssets, totalPositionsInitialMargin, totalOrdersInitialMargin])
  // 仓位拼装止盈止损数据：tpOSlList，tpVolume， slVolume，新增预估强平价
  const positionsWithTpOSl = useMemo(() => {
    const { armTpOSls = [] } = armShowOrders
    armPositions.forEach((item) => {
      let tpVolume = 0
      let slVolume = 0
      const tpOSlList = armTpOSls.length
        ? armTpOSls.filter((tpSlItem) => {
            if (item.accountId + item.symbol === tpSlItem.accountId + tpSlItem.symbol) {
              if (tpSlItem.type === 'TAKE_PROFIT_MARKET') {
                // 止盈单
                tpVolume = bigNumberPlus(tpVolume, Number(tpSlItem.size))
              } else {
                slVolume = bigNumberPlus(slVolume, Number(tpSlItem.size))
              }
              return tpSlItem
            }
          })
        : defaultArrayRef.current
      item.tpOSlList = tpOSlList.length
        ? sortObjectArrayByKey(tpOSlList, 'createdAt', 'up')
        : tpOSlList
      item.tpVolume = tpVolume
      item.slVolume = slVolume
      /** 预估强平价
             liqPrice = (TotalMaintenanceMargin - TotalAccountValue) /
             (position.size * (position.side === 'LONG' ? 1 : -1) - abs(position.size) x position.maintenanceMarginRate)
             + position.oraclePrice;
             * 多仓 Rounding_floor(liqPrice, tickSize)
             * 空仓 Rounding_ceil(liqPrice, tickSize)
             */
      item.liqPrice =
        (totalPositionsMaintenanceMargin - totalAssets) /
          (item.size * (item.side === 'LONG' ? 1 : -1) - item.size * item.maintenanceMarginRate) +
        item.oraclePrice
      /** 价格改为破产价
             破产价： P_bankrupt
             P_current: 预言机价格
             S_current: 仓位数量，为空时取负值
             TotalAccountValue: 总资产
      
             当S_current  > 0 (多仓):   P_bankrupt = Rounding_floor(P_current - TotalAccountValue / S_current , tickSize)
             当S_current  < 0 (空仓):   P_bankrupt = Rounding_ceiling( P_current - TotalAccountValue / S_current, tickSize)
      
             // 前端实现
             const bankruptPrice = oraclePrice - (totalAssets / (positionSize * (positionSide === 'LONG' ? 1 : -1)))
      
             */
    })
    return sortObjectArrayByKey(armPositions, 'symbol', 'up')
  }, [armShowOrders, armPositions, totalPositionsMaintenanceMargin, totalAssets])
  const klineShowConditionalOrderList = useMemo(() => {
    const tempList = [...armShowOrders.armTpOSls, ...armShowOrders.armConditionals]
    return tempList.length ? tempList : defaultArrayRef.current
  }, [armShowOrders.armTpOSls, armShowOrders.armConditionals])
  return {
    totalAssets,
    balance: availableBalance,
    myBonus: bonus,
    positionList: positionsWithTpOSl.length ? positionsWithTpOSl : defaultArrayRef.current,
    activeOrderList: armShowOrders.armActives.length
      ? armShowOrders.armActives
      : defaultArrayRef.current,
    conditionalOrderList: armShowOrders.armConditionals.length
      ? armShowOrders.armConditionals
      : defaultArrayRef.current,
    filledList: armFilled.length ? armFilled : defaultArrayRef.current,
    closePnLList: armClosePnLList.length ? armClosePnLList : defaultArrayRef.current,
    tradeHistoryList: armTradeHistory.length ? armTradeHistory : defaultArrayRef.current,
    klineShowConditionalOrderList,
    customInitialMarginRateMap,
  }
}
