import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Stack, Typography, Box, IconButton, styled } from '@mui/material'

import Dropdown from '../../../components/dropdown'
import { DEFAULT_TXT, ENUM_orderBookType } from '../../../constant'

import AllIcon from './img/orderAll-v1-normal.svg'
import BuyIcon from './img/orderBuy-v1.svg'
import SellIcon from './img/orderSell-v1.svg'

import { armListWithDeepDegree } from '@/components/trade/utils/funcs/formula'
import {
  bigNumberPlus,
  sortObjectArrayByKey,
  toPrecisionString,
} from '@/components/trade/utils/funcs'
import formatPriceUI from '@/utils/pairPriceDiget'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import { nuvo } from '@/utils/nuvo'
import usePairPriceColor from '@/hooks/usePairPriceColor'
import usePairStore from '@/models/usePairStore'
import useEventChannel from '@/hooks/useEventChannel'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const StyledIconButton = styled(IconButton)(({ active }) => ({
  padding: '4px 12px',
  borderRadius: '20px',
  backgroundColor: active ? '#333439 !important' : 'transparent',
}))

function OrderBook({ buyList, sellList, maxTotal, activeOrders = [] }) {
  const pairId = usePairStore((state) => state.pairId)
  const pairPrice = usePairStore((state) => state.pairPrice)
  const pairList = usePairStore((state) => state.pairList)
  const pairPriceColor = usePairPriceColor()
  const pair = usePairStore((state) => state.pair)
  const { emit } = useEventChannel()
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const lastSymbolRef = useRef() // 记录上一个币对名称
  const [orderBookType, setOrderBookType] = useState(ENUM_orderBookType.all)
  const [deepValue, setDeepValue] = useState(1)
  // 显示数据的条数
  const showItemLen = useMemo(() => {
    const len = isMobile ? 5 : 9
    return orderBookType === ENUM_orderBookType.all ? len : len * 2
  }, [orderBookType, isMobile])

  // 深度列表
  const deepList = useMemo(() => {
    const digitMerge = pairList.find((x) => x.pairId === pairId)?.digitMerge

    if (digitMerge?.length) {
      const tempList = sortObjectArrayByKey(
        digitMerge.map((item) => ({
          label: item,
          value: item,
        })),
        'value',
        'up',
      )
      setDeepValue(tempList[0].value)
      return tempList
    }
    return []
  }, [pairList, pairId])

  // 挂载活动单数据
  const armWithActiveOrder = useCallback(
    (list, type) => {
      if (list.length) {
        list.forEach((item) => {
          item.orderList = []
          activeOrders.forEach(({ side, price: odPrice, size, id }) => {
            if (side === type) {
              const orderPrice = Number(odPrice)
              const itemPrice = Number(item.price)
              if (type === 'BUY') {
                const upperPrice = bigNumberPlus(itemPrice, Number(deepValue))
                if (orderPrice < upperPrice && orderPrice >= itemPrice) {
                  item.orderList.push({
                    id: id,
                    size: size,
                    price: odPrice,
                  })
                }
              } else {
                const lowerPrice = bigNumberPlus(itemPrice, -deepValue)
                if (orderPrice > lowerPrice && orderPrice <= itemPrice) {
                  item.orderList.push({
                    id: id,
                    size: size,
                    price: odPrice,
                  })
                }
              }
            }
          })
        })
      }
      return list
    },
    [activeOrders, deepValue],
  )

  const buyShowList = useMemo(() => {
    const isRightSymbol = lastSymbolRef.current === undefined || lastSymbolRef.current === pairId
    if (isRightSymbol && buyList && buyList.length) {
      const armBuyList = armListWithDeepDegree(buyList, 'buy', {
        degree: deepValue,
        pricePrecision: pair.priceDig,
        sizePrecision: pair.amountDig,
      })
      const to = armBuyList.length > showItemLen ? showItemLen : armBuyList.length
      return armWithActiveOrder(armBuyList.slice(0, to), 'BUY')
    }
    return new Array(showItemLen).fill({})
  }, [pairId, buyList, showItemLen, deepValue, pair.priceDig, pair.amountDig, armWithActiveOrder])

  const sellShowList = useMemo(() => {
    const isRightSymbol = lastSymbolRef.current === undefined || lastSymbolRef.current === pairId
    if (isRightSymbol && sellList && sellList.length) {
      const armSellList = armListWithDeepDegree(sellList, 'sell', {
        degree: deepValue,
        pricePrecision: pair.priceDig,
        sizePrecision: pair.amountDig,
      })
      const to = armSellList.length > showItemLen ? showItemLen : armSellList.length
      return armWithActiveOrder(armSellList.slice(0, to).reverse(), 'SELL')
    }
    return new Array(showItemLen).fill({})
  }, [pairId, sellList, showItemLen, deepValue, pair.priceDig, pair.amountDig, armWithActiveOrder])

  const getTotalRatio = useCallback(
    (total) => {
      return maxTotal ? -toPrecisionString((total / maxTotal) * 100, 2) : '0'
    },
    [maxTotal],
  )

  const formatZero = (price) => {
    if (price === 0) {
      return '<' + deepValue
    }
    return price
  }

  useEffect(() => {
    if (pairId) {
      lastSymbolRef.current = pairId
    }
  }, [pairId])

  return (
    <Stack direction="column" sx={{ height: '100%', px: 2 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" alignItems="center" gap={1} py={1.5}>
          <StyledIconButton
            active={orderBookType === ENUM_orderBookType.all ? 1 : 0}
            onClick={() => setOrderBookType(ENUM_orderBookType.all)}
          >
            <AllIcon />
          </StyledIconButton>
          <StyledIconButton
            active={orderBookType === ENUM_orderBookType.buy ? 1 : 0}
            onClick={() => setOrderBookType(ENUM_orderBookType.buy)}
          >
            <BuyIcon />
          </StyledIconButton>
          <StyledIconButton
            active={orderBookType === ENUM_orderBookType.sell ? 1 : 0}
            onClick={() => setOrderBookType(ENUM_orderBookType.sell)}
          >
            <SellIcon />
          </StyledIconButton>
        </Stack>
        <Dropdown
          value={deepValue}
          dataList={deepList}
          onChange={setDeepValue}
          className="order-book-deep"
        />
      </Stack>

      <Stack direction="row" alignItems="center">
        <Typography flex={1} fontSize={12} fontWeight={400} color="secondary">
          {t('orderbook.price', { type: pair.tokenBSymbol })}
        </Typography>
        <Typography flex={1} fontSize={12} fontWeight={400} color="secondary">
          {t('orderbook.quantity', { type: pair.tokenASymbol })}
        </Typography>
        <Typography align="right" flex={1} fontSize={12} fontWeight={400} color="secondary">
          {t('orderbook.total', { type: pair.tokenASymbol })}
        </Typography>
      </Stack>

      <Stack
        direction="column"
        sx={{ flex: 1, overflowX: 'hidden', overflowY: 'auto', scrollbarWidth: 'none' }}
      >
        {/*卖单*/}
        {orderBookType !== ENUM_orderBookType.buy && (
          <Stack direction="column" justifyContent="flex-end" sx={{ flex: 1 }}>
            {sellShowList.map((item, idx) => (
              <Stack
                direction="row"
                alignItems="center"
                key={`${idx}${item.price}${item.size}`}
                sx={{
                  '&:hover': { backgroundColor: item.price ? '#1f1f1f' : 'transparent' },
                  cursor: item.price ? 'pointer' : 'default',
                  height: 24,
                  position: 'relative',
                }}
                onClick={() => {
                  if (item.price) {
                    emit('orderBookPrice', item.price)
                  }
                }}
              >
                <Typography flex={1} fontSize={12} fontWeight={400} className="com-color-short">
                  {item.price || item.size ? formatZero(item.price) : DEFAULT_TXT}
                </Typography>
                <Typography flex={1} fontSize={12} fontWeight={400}>
                  {item.size
                    ? formatPrecisionUI(nuvo.formatUnits(item.size, pair.tokenADecimals), 0)
                    : DEFAULT_TXT}
                </Typography>
                <Typography align="right" flex={1} fontSize={12} fontWeight={400}>
                  {item.total
                    ? formatPrecisionUI(nuvo.formatUnits(item.total, pair.tokenADecimals), 0)
                    : DEFAULT_TXT}
                </Typography>
                <Box
                  sx={{
                    position: 'absolute',
                    right: '-100%',
                    width: '100%',
                    height: 24,
                    backgroundColor: 'rgba(241, 93, 84, 0.08)',
                    transform: `translateX(${getTotalRatio(item.total || 0)}%)`,
                    transition: 'transform 0.12s ease-in-out',
                  }}
                />
              </Stack>
            ))}
          </Stack>
        )}

        {/*当前价格*/}
        <Stack
          direction="row"
          alignItems="center"
          sx={{ height: 34, cursor: 'pointer' }}
          onClick={() => emit('orderBookPrice', formatPriceUI(pairPrice, pairId, 18, false))}
        >
          <Typography fontSize={16} fontWeight={700} className={pairPriceColor}>
            {formatPriceUI(pairPrice, pairId, 18)}
          </Typography>
        </Stack>

        {/*买单*/}
        {orderBookType !== ENUM_orderBookType.sell && (
          <Box sx={{ flex: 1 }}>
            {buyShowList.map((item, idx) => (
              <Stack
                direction="row"
                alignItems="center"
                key={`${idx}${item.price}${item.size}`}
                sx={{
                  '&:hover': { backgroundColor: item.price ? '#1f1f1f' : 'transparent' },
                  cursor: item.price ? 'pointer' : 'default',
                  height: 24,
                  position: 'relative',
                }}
                onClick={() => {
                  if (item.price) {
                    emit('orderBookPrice', item.price)
                  }
                }}
              >
                <Typography flex={1} fontSize={12} fontWeight={400} className="com-color-long">
                  {item.price || item.size ? formatZero(item.price) : DEFAULT_TXT}
                </Typography>
                <Typography flex={1} fontSize={12} fontWeight={400}>
                  {item.size
                    ? formatPrecisionUI(nuvo.formatUnits(item.size, pair.tokenADecimals), 0)
                    : DEFAULT_TXT}
                </Typography>
                <Typography align="right" flex={1} fontSize={12} fontWeight={400}>
                  {item.total
                    ? formatPrecisionUI(nuvo.formatUnits(item.total, pair.tokenADecimals), 0)
                    : DEFAULT_TXT}
                </Typography>
                <Box
                  sx={{
                    position: 'absolute',
                    right: '-100%',
                    width: '100%',
                    height: 24,
                    backgroundColor: 'rgba(0, 255, 209, .08)',
                    transform: `translateX(${getTotalRatio(item.total || 0)}%)`,
                    transition: 'transform 0.12s ease-in-out',
                  }}
                />
              </Stack>
            ))}
          </Box>
        )}
      </Stack>
    </Stack>
  )
}
export default React.memo(OrderBook)
