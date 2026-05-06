import { memo, useCallback, useEffect, useRef, useState } from 'react'

import {
  bigNumberMultiply,
  toPrecisionString,
  toPrecisionStringWithType,
  toTickSizeRoundString,
} from '@/components/trade/utils/funcs'
import OrderInput from '@/components/trade/components/orderInput'
import { useLanguage } from '@/language'
import useToast from '@/hooks/useToast'
import Icon from '@/components/public/icon'

function LimitOrder({
  chartRef,
  enableQuickTrading,
  symbolInfo: {
    symbol,
    lastPrice,
    priceStep,
    pricePrecision,
    sizePrecision,
    minOrderSize,
    sizeStep,
    currentCoin,
  },
  takerFeeRate,
  createOrderHandler,
}) {
  const multiLanguage = useLanguage()
  const toast = useToast()
  const [show, setShow] = useState(true)
  const [active, setActive] = useState(false)
  const [orderType, setOrderType] = useState('')
  const [orderQty, setOrderQty] = useState('')
  const [orderPrice, setOrderPrice] = useState('')
  const [position, setPosition] = useState({})
  const limitOrderDomRef = useRef(null)
  const loadingRef = useRef(false)
  const handleHidePanel = useCallback(() => {
    setShow(false)
    setOrderPrice('')
  }, [])
  const handleOnFocus = useCallback(() => {
    setActive(true)
  }, [])
  const handleOnBlur = useCallback(() => {
    setActive(false)
  }, [])
  const handleAddClick = useCallback(
    (e) => {
      if (enableQuickTrading) {
        const iframe_tv = document.querySelector('iframe[name^="tradingview"]')
        let drawBarWidth = 6
        if (iframe_tv) {
          const drawBarDom = iframe_tv.contentDocument.querySelector('#drawing-toolbar')
          if (drawBarDom) {
            drawBarWidth = drawBarDom.offsetWidth
          }
        }
        try {
          const rightPriceScale = chartRef.current.chartWidget
            .activeChart()
            .getPanes()[0]
            .getRightPriceScales()
          const leftPriceScale = chartRef.current.chartWidget
            .activeChart()
            .getPanes()[0]
            .getLeftPriceScales()
          if (rightPriceScale.length) {
            const mainPanelWidth = rightPriceScale[0]._chartModel._width

            const right =
              limitOrderDomRef.current.parentNode.clientWidth - drawBarWidth - mainPanelWidth + 16
            setPosition({
              right,
              top: e.clientY,
            })
          } else {
            const mainPanelWidth = leftPriceScale[0]._chartModel._width

            const left = limitOrderDomRef.current.parentNode.clientWidth + 20 - mainPanelWidth
            setPosition({
              left,
              top: e.clientY,
            })
          }
        } catch (e) {
          setPosition({
            top: '2000px',
          })
        }
        setOrderQty('')
        const price = toTickSizeRoundString(e.price, priceStep)
        setOrderPrice(price)
      } else {
        try {
          const chart = chartRef.current.chartWidget.activeChart()
          if (chart) {
            chart.createShape(
              {
                price: e.price,
              },
              { shape: 'horizontal_line' },
            )
          }
        } catch (e) {
          console.log('--error--', e)
        }
      }
    },
    [chartRef, enableQuickTrading, priceStep],
  )
  const handleOrderClick = useCallback(() => {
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
    const price = toTickSizeRoundString(orderPrice, priceStep)
    const limitFee = bigNumberMultiply(takerFeeRate, Number(orderQty), Number(price), 1.1)
    const params = {
      symbol,
      side: orderType,
      type: 'LIMIT',
      size: orderQty,
      price: toPrecisionString(Number(price), pricePrecision),
      limitFee: toPrecisionStringWithType(limitFee, 6, 'ceil'),
    }
    createOrderHandler(
      params,
      () => {
        setShow(false)
        setOrderQty('')
        setOrderPrice('')
        loadingRef.current = false
      },
      () => {
        loadingRef.current = false
      },
    )
  }, [symbol, orderPrice, orderType, takerFeeRate, orderQty, priceStep, pricePrecision])
  useEffect(() => {
    setShow(false)
    const widget = chartRef.current.chartWidget
    widget?.subscribe('onPlusClick', handleAddClick)
    return () => {
      try {
        chartRef.current.chartWidget.unsubscribe('onPlusClick', handleAddClick)
      } catch (e) {
        console.log('--error--', e)
      }
    }
  }, [handleAddClick])
  useEffect(() => {
    if (orderPrice && lastPrice) {
      setOrderType(Number(orderPrice) > Number(lastPrice) ? 'SELL' : 'BUY')
      setShow(true)
    } else {
      setShow(false)
    }
  }, [orderPrice, lastPrice])
  return (
    <div
      className={`kline-limit-order${active ? ' active-ctr' : ''}`}
      ref={limitOrderDomRef}
      style={{ ...position, display: show ? 'block' : 'none' }}
    >
      <div className="order-line">
        <Icon name="Close_thin" className="limit-order-icon" onClick={handleHidePanel} />
        <div className="kline-order-input">
          <div className="input-label">
            {multiLanguage('qty_kline')}({currentCoin})
          </div>
          <OrderInput
            className="market-qty-input"
            value={orderQty}
            onChange={setOrderQty}
            minNumber={Number(minOrderSize)}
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
          className={`order-btn order-${orderType === 'BUY' ? 'buy' : 'sell'}`}
          onClick={handleOrderClick}
        >
          <div className="btn-label">
            {multiLanguage(orderType === 'BUY' ? 'limitBuy_kline' : 'limitSell_kline')}
          </div>
          <div className="btn-value">{orderPrice}</div>
        </div>
      </div>
    </div>
  )
}
export default memo(LimitOrder)
