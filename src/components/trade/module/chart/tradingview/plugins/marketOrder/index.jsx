import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import './style.scss'
import dragIcon from './img/drag.svg'

import OrderInput from '@/components/trade/components/orderInput'
import { getStoreItem, setStoreItem } from '@/components/trade/utils/funcs/tradeStore'
import {
  bigNumberMultiply,
  toPrecisionString,
  toPrecisionStringWithType,
  toTickSizeRoundString,
} from '@/components/trade/utils/funcs'
import { useLanguage } from '@/language'
import useToast from '@/hooks/useToast'
import { getFullElement } from '@/components/trade/module/chart/tradingview/plugins/full'

const qtyRateList = [25, 50, 75, 100]
const marketPositionKey = 'kline.market.position' // {left: '10%', top: '0%'}
function MarketOrder({
  klineSizeString,
  recentlyPriceMap,
  symbolInfo: {
    symbol,
    priceStep,
    pricePrecision,
    sizePrecision,
    minOrderSize,
    sizeStep,
    currentCoin,
  },
  maxMarketQTY,
  takerFeeRate,
  createOrderHandler,
  getMarketOrderPriceHandler,
}) {
  const multiLanguage = useLanguage()
  const toast = useToast()
  const [active, setActive] = useState(false)
  const [position, setPosition] = useState(() => {
    const lastPosition = getStoreItem(marketPositionKey)
    return lastPosition || { top: '15%', left: '10%' }
  })
  const marketDomRef = useRef(null)
  const loadingRef = useRef(false)
  const moveEdge = useRef({
    minLeft: 0,
    minTop: 0,
    maxLeft: 100,
    maxTop: 100,
    width: 200,
    height: 200,
  })
  const enableDragRef = useRef(false)
  const offsetRef = useRef({ x: 0, y: 0 })
  const [orderQty, setOrderQty] = useState('')
  const [showAddition, setShowAddition] = useState(false)
  const currentRate = useMemo(() => {
    return Number(toPrecisionString((orderQty / maxMarketQTY) * 100, 1))
  }, [maxMarketQTY, orderQty])
  const handleShowAddition = useCallback(() => {
    setShowAddition(true)
  }, [])
  const handleHideAddition = useCallback(() => {
    setShowAddition(false)
  }, [])
  const handleMouseDown = useCallback(
    (ev) => {
      enableDragRef.current = true
      offsetRef.current.x = ev.clientX - ev.currentTarget.offsetLeft
      offsetRef.current.y = ev.clientY - ev.currentTarget.offsetTop
      ev.currentTarget.parentNode.addEventListener('mousemove', handleMouseMove)
    },
    [handleMouseMove],
  )
  const handleMouseUp = useCallback(
    (ev) => {
      enableDragRef.current = false
      ev.currentTarget.parentNode.removeEventListener('mousemove', handleMouseMove)
    },
    [handleMouseMove],
  )
  const handleMouseMove = useCallback((ev) => {
    if (enableDragRef.current) {
      ev.preventDefault()
      let newLeft = ev.clientX - offsetRef.current.x
      let newTop = ev.clientY - offsetRef.current.y
      newLeft = Math.min(Math.max(moveEdge.current.minLeft, newLeft), moveEdge.current.maxLeft)
      newTop = Math.min(Math.max(moveEdge.current.minTop, newTop), moveEdge.current.maxTop)
      const newPosition = {
        left: `${((newLeft / moveEdge.current.width) * 100).toFixed(2)}%`,
        top: `${((newTop / moveEdge.current.height) * 100).toFixed(2)}%`,
      }
      setPosition(newPosition)
      setStoreItem(marketPositionKey, newPosition)
    }
  }, [])
  const handleOnFocus = useCallback(() => {
    setActive(true)
  }, [])
  const handleOnBlur = useCallback(() => {
    setActive(false)
  }, [])
  const handleClickRate = useCallback(
    (rate) => {
      return () => {
        setOrderQty(
          maxMarketQTY ? toTickSizeRoundString((rate * maxMarketQTY) / 100, sizeStep) : '',
        )
      }
    },
    [maxMarketQTY, sizeStep],
  )
  const handleOrderClick = useCallback(
    (side) => {
      return () => {
        if (loadingRef.current) {
          return
        }
        loadingRef.current = true
        if (!orderQty) {
          toast.info(multiLanguage('toastInputQty'))
          setTimeout(() => {
            loadingRef.current = false
          }, 1000)
          return
        }
        const price = toTickSizeRoundString(
          getMarketOrderPriceHandler(side === 'BUY' ? 'LONG' : 'SHORT', Number(orderQty)),
          priceStep,
        )
        const limitFee = bigNumberMultiply(takerFeeRate, Number(orderQty), Number(price), 1.1)
        const params = {
          symbol,
          side,
          type: 'MARKET',
          size: orderQty,
          price: toPrecisionString(Number(price), pricePrecision),
          limitFee: toPrecisionStringWithType(limitFee, 6, 'ceil'),
        }
        createOrderHandler(
          params,
          () => {
            setOrderQty('')
            loadingRef.current = false
          },
          () => {
            loadingRef.current = false
          },
        )
      }
    },
    [
      orderQty,
      getMarketOrderPriceHandler,
      priceStep,
      takerFeeRate,
      symbol,
      pricePrecision,
      createOrderHandler,
      toast,
      multiLanguage,
    ],
  )
  useEffect(() => {
    if (marketDomRef.current) {
      const { clientWidth, clientHeight } = marketDomRef.current.parentNode
      moveEdge.current.maxLeft = clientWidth - marketDomRef.current.offsetWidth
      moveEdge.current.maxTop = clientHeight - marketDomRef.current.offsetHeight - 20
      moveEdge.current.width = clientWidth
      moveEdge.current.height = clientHeight
      marketDomRef.current.parentNode.addEventListener('mouseleave', handleMouseUp)
    }
  }, [])
  useEffect(() => {
    if (marketDomRef.current) {
      setPosition((prePos) => {
        let newLeft = (window.parseFloat(prePos.left) * moveEdge.current.width) / 100
        let newTop = (window.parseFloat(prePos.top) * moveEdge.current.height) / 100
        const { clientWidth, clientHeight } = marketDomRef.current.parentNode
        moveEdge.current.maxLeft = clientWidth - marketDomRef.current.offsetWidth
        moveEdge.current.maxTop = clientHeight - marketDomRef.current.offsetHeight - 20
        moveEdge.current.width = clientWidth
        moveEdge.current.height = clientHeight
        newLeft = Math.min(Math.max(moveEdge.current.minLeft, newLeft), moveEdge.current.maxLeft)
        newTop = Math.min(Math.max(moveEdge.current.minTop, newTop), moveEdge.current.maxTop)
        const newPosition = {
          left: `${((newLeft / moveEdge.current.width) * 100).toFixed(2)}%`,
          top: `${((newTop / moveEdge.current.height) * 100).toFixed(2)}%`,
        }
        setStoreItem(marketPositionKey, newPosition)
        return newPosition
      })
    }
  }, [klineSizeString, getFullElement()])
  return (
    <div
      className={`kline-market-order${active ? ' active-ctr' : ''}${
        showAddition || active ? '' : ' default-bg'
      }`}
      onMouseEnter={handleShowAddition}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleHideAddition}
      onClick={(event) => event.stopPropagation()}
      style={position}
      ref={marketDomRef}
    >
      <div className="order-line">
        <div className="market-drag">
          <img src={dragIcon} className="market-drag-icon" alt="" />
        </div>
        <div
          className="order-btn order-buy"
          onClick={handleOrderClick('BUY')}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="btn-label">{multiLanguage('marketBuy_kline')}</div>
          <div className="btn-value">
            {toPrecisionString(recentlyPriceMap.bid1, pricePrecision)}
          </div>
        </div>
        <div className="kline-order-input">
          <div className="input-label">
            {multiLanguage('qty_kline')}({currentCoin})
          </div>
          <OrderInput
            className="market-qty-input"
            value={orderQty}
            onChange={setOrderQty}
            minNumber={Number(minOrderSize)}
            maxNumber={maxMarketQTY}
            precision={sizePrecision}
            step={sizeStep}
            placeholder={multiLanguage('qty')}
            onFocus={handleOnFocus}
            onBlur={handleOnBlur}
          />
          <div className="size-tips">
            {multiLanguage('minOrderSize_kline')} {Number(minOrderSize) || ''} {currentCoin}
          </div>
        </div>
        <div
          className="order-btn order-sell"
          onClick={handleOrderClick('SELL')}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="btn-label">{multiLanguage('marketSell_kline')}</div>
          <div className="btn-value">
            {toPrecisionString(recentlyPriceMap.ask1, pricePrecision)}
          </div>
        </div>
      </div>
      {showAddition && (
        <div className="addition-line">
          <div className="order-qty-rate-line">
            {qtyRateList.map((item) => (
              <div
                key={item}
                className={`qty-rate-item${currentRate === item ? ' rate-checked' : ''}`}
                onClick={handleClickRate(item)}
              >
                {item}%
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
export default memo(MarketOrder)
