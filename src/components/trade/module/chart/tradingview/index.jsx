import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { widget } from './lib/charting_library.esm'
import { defaultKlineConfig, getTimezone } from './config'
import { genSymbolInfo } from './data/genSymbolInfo'
import { useGenSubscribe, genUnsubscribe, forceUnsubscribe } from './data/genRealtime'
import { useGenKlineList } from './data/genKlineList'

import usePairStore from '@/models/usePairStore'
import TVChart from '@/assets/js/tradingview'
import {
  KLINE_LOCAL_KEY,
  longShortColorMap,
  NEED_UNSUBSCRIBE_DURATION,
  TRADING_VIEW_LOCALE_MAP,
} from '@/components/trade/constant'
import { useVisibilityChange } from '@/components/trade/utils/hooks/visibilitychange'
import {
  getNewStateOfVolumeColor2,
  resetTVBg,
} from '@/components/trade/module/chart/tradingview/data/resetStateWithColor'
import { getStoreItem, setStoreItem } from '@/utils/globalLocalStore'
import useGenChartLines from '@/components/trade/module/chart/tradingview/plugins/genChartLines'
import { setKLineColor } from '@/assets/js/tradingview/overrides'
import { addFullscreen } from '@/components/trade/module/chart/tradingview/plugins/full'

const isGridTradeEnabled = import.meta.env.VITE_GRID_TRADE_ENABLED === 'true'

const clearResolutionKey = 'clear_tv_favorite'
if (!getStoreItem(clearResolutionKey)) {
  window.localStorage.removeItem('l2dex.tv.setting.adapter')
  setStoreItem(clearResolutionKey, true)
}
function TradingView({
  show,
  themeName = 'v1-normal',
  klineListMap: { positionList = [], activeOrderList = [], conditionalOrderList = [] } = {},
}) {
  const pair = usePairStore((state) => state.pair)
  const pairId = usePairStore((state) => state.pairId)
  const [chartReady, setChartReady] = useState(false)
  const TVRef = useRef(null)
  const lastInstrumentTopicRef = useRef(null)
  const lastCandleTopicRef = useRef(null)
  const lastInstrumentHandleRef = useRef()
  const lastCandleHandleRef = useRef()
  const currentSymbolNameRef = useRef('')
  const lastCandleRef = useRef(null)
  const hideTimerRef = useRef(null)

  const getBars = useGenKlineList({
    klineStartTime: 0,
    lastCandleRef,
    lastInstrumentTopicRef,
    lastInstrumentHandleRef,
    lastCandleTopicRef,
    lastCandleHandleRef,
  })
  const subscribeBars = useGenSubscribe({
    lastCandleRef,
    lastInstrumentTopicRef,
    lastInstrumentHandleRef,
    lastCandleTopicRef,
    lastCandleHandleRef,
    currentSymbolNameRef,
  })

  const { i18n } = useTranslation()
  const lang = i18n.language
  const locale = useMemo(() => {
    return TRADING_VIEW_LOCALE_MAP[lang || 'en-US'] || 'en'
  }, [lang])
  const klineOptions = useMemo(() => {
    const options = {
      ...defaultKlineConfig,
      locale,
      symbol: pairId,
      symbols: {
        ...genSymbolInfo({
          symbol: pairId,
          pricePrecision: pair.priceDig,
          baseCoin: pair.tokenBSymbol,
          sizePrecision: pair.amountDig,
        }),
      },
      getBars,
      subscribeBars,
      unsubscribeBars: genUnsubscribe,
      handleHeaderReady: () => {
        addFullscreen(TVRef, document.querySelector('.detail-tv'))
      },
      handleChartReady: () => {
        setChartReady(true)
      },
    }
    const timezone = getTimezone()
    if (timezone) {
      options.timezone = timezone
    }
    return options
  }, [locale, pairId, pair.priceDig, pair.tokenBSymbol, pair.amountDig, getBars, subscribeBars])

  const handleChangeTheme = useCallback(() => {
    if (TVRef.current) {
      const colorMap = longShortColorMap[themeName]
      setKLineColor(colorMap.long, colorMap.short)
      const lastThemeName = getStoreItem('lastThemeName')
      if (TVRef.current.chartWidget) {
        const newState = getNewStateOfVolumeColor2(
          KLINE_LOCAL_KEY,
          longShortColorMap[lastThemeName],
          colorMap,
        )
        if (newState) {
          try {
            lastCandleRef.current = null
            TVRef.current.destroy()
            TVRef.current = null
            setChartReady(false)
            lastCandleRef.current = null
            TVRef.current = new TVChart(klineOptions, widget)
          } catch (e) {
            console.log('--error--', e)
          }
        }
      }
    }
  }, [themeName, klineOptions])

  const handleResetTVData = useCallback(() => {
    if (TVRef.current) {
      TVRef.current.resetData()
    } else {
      TVRef.current = new TVChart(klineOptions, widget)
    }
  }, [klineOptions])

  const addOrderLine = useCallback(
    ({ price, quantity, color, text }) => {
      if (TVRef.current) {
        TVRef.current.chartWidget
          .activeChart()
          .createOrderLine()
          .setPrice(price)
          .setText(text)
          .setQuantity(quantity)
          .setBodyTextColor('#fff')
          .setBodyBackgroundColor(color)
          .setBodyBorderColor(color)
          .setQuantityBackgroundColor(color)
          .setQuantityBorderColor(color)
          .setLineColor(color)
          .setLineStyle(3)
      }
    },
    [TVRef],
  )

  useEffect(() => {
    if (themeName) {
      const colorMap = longShortColorMap[themeName]
      setKLineColor(colorMap.long, colorMap.short)
    }
  }, [themeName])

  useEffect(() => {
    if (TVRef.current) {
      handleChangeTheme()
    }
  }, [handleChangeTheme])

  useEffect(() => {
    if (pairId) {
      currentSymbolNameRef.current = pairId
    }
    if (pairId && show && !TVRef.current) {
      lastCandleRef.current = null
      TVRef.current = new TVChart(klineOptions, widget)
    }
    return () => {
      if (TVRef.current) {
        setChartReady(false)
        TVRef.current.destroy()
        TVRef.current = null
      }
    }
  }, [pairId, show, klineOptions])

  useEffect(() => {
    if (pairId) {
      resetTVBg(KLINE_LOCAL_KEY)
      if (show) {
        if (hideTimerRef.current === undefined || !TVRef.current) {
          lastCandleRef.current = null
          handleResetTVData()
        }
        if (hideTimerRef.current) {
          clearTimeout(hideTimerRef.current)
          hideTimerRef.current = null
        }
      } else {
        // 定时取消订阅
        hideTimerRef.current = setTimeout(() => {
          if (TVRef.current) {
            forceUnsubscribe({
              lastCandleRef,
              lastInstrumentTopicRef,
              lastInstrumentHandleRef,
              lastCandleTopicRef,
              lastCandleHandleRef,
            })
          }
          hideTimerRef.current = undefined
        }, NEED_UNSUBSCRIBE_DURATION)
      }
    }
  }, [show, handleResetTVData, pairId])

  useGenChartLines({
    chartReady,
    chartRef: TVRef,
    positionList,
    activeOrderList,
    conditionalOrderList,
  })

  useVisibilityChange({
    handleShow: handleResetTVData,
    duration: 600, // 10分钟 单位秒
  })

  useEffect(() => {
    // TODO: grid order line
    if (!isGridTradeEnabled) return

    TVRef.current.chartWidget.onChartReady(() => {
      addOrderLine({
        price: '51.1',
        quantity: '100',
        color: '#00C493',
        text: 'Limit',
      })
      addOrderLine({
        price: '51.5',
        quantity: '100',
        color: '#F1493F',
        text: 'Limit',
      })
    })
  }, [addOrderLine])

  return <div id="tvCtr" className="chart-area" style={{ height: '100%' }} />
}
export default React.memo(TradingView)
