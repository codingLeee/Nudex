import React, { useEffect, useMemo, useRef } from 'react'
import { ethers } from 'ethers'
import BigNumber from 'bignumber.js'

import DepthChart from './lib/depth'

import { longShortColorMap } from '@/components/trade/constant'
import './style.scss'
import usePairStore from '@/models/usePairStore'
import formatPriceUI from '@/utils/pairPriceDiget'
import { getPair } from '@/utils/pair'

function Depth({ show, themeName = 'v1-normal', buyList, sellList }) {
  const depthRef = useRef(null)
  const pairId = usePairStore((state) => state.pairId)
  const pairPrice = usePairStore((state) => state.pairPrice)
  const pair = usePairStore((state) => state.pair)
  const sizeDecimals = useMemo(() => getPair(pairId).tokenADecimals, [pairId])

  const lastPrice = useMemo(() => {
    return formatPriceUI(pairPrice, pairId, pair.tokenBDecimals, false)
  }, [pairId, pairPrice, pair])

  const themeColorMap = useMemo(() => {
    return longShortColorMap[themeName]
  }, [themeName])

  const formatedList = useMemo(() => {
    return {
      buyList: buyList.map((item) => ({
        ...item,
        total: ethers
          .formatUnits(BigNumber(String(item.total).split('.')[0]).toFixed(), sizeDecimals)
          .toString(),
      })),
      sellList: sellList.map((item) => ({
        ...item,
        total: ethers
          .formatUnits(BigNumber(String(item.total).split('.')[0]).toFixed(), sizeDecimals)
          .toString(),
      })),
    }
  }, [buyList, sellList, sizeDecimals])

  useEffect(() => {
    if (depthRef.current) {
      depthRef.current.setConfig({
        colorLong: themeColorMap.long,
        colorShort: themeColorMap.short,
      })
      depthRef.current.drawChart(lastPrice, {
        buyList: formatedList.buyList,
        sellList: formatedList.sellList,
      })
    }
  }, [lastPrice, themeColorMap, formatedList.buyList, formatedList.sellList])

  useEffect(() => {
    if (show) {
      if (!depthRef.current) {
        depthRef.current = new DepthChart({
          containerId: 'xDepthCtr',
          dataList: {
            buyList,
            sellList,
          },
          lastPrice,
          configs: {
            pricePrecision: pair.priceDig,
            sizePrecision: pair.amountDig,
            colorLong: themeColorMap.long,
            colorShort: themeColorMap.short,
          },
        })
      } else {
        depthRef.current.setConfig({
          pricePrecision: pair.priceDig,
          sizePrecision: pair.amountDig,
          colorLong: themeColorMap.long,
          colorShort: themeColorMap.short,
        })
      }
    }
  }, [
    show,
    pair.priceDig,
    pair.amountDig,
    buyList,
    sellList,
    lastPrice,
    themeColorMap.long,
    themeColorMap.short,
  ])

  return <div id="xDepthCtr" className="x-depth-ctr" />
}
export default React.memo(Depth)
