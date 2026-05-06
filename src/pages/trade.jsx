// exchange trade
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import GridLayout from 'react-grid-layout'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import '@/components/trade/module/trade.scss'

import LayoutMobile from '@/components/trade/components/LayoutMobile'
import Header from '@/components/trade/module/header'
import AcknowledgeTerms from '@/components/trade/components/AcknowledgeTerms'
import Chart from '@/components/trade/module/chart'
import History from '@/components/trade/module/history'
import NuvoPositions from '@/components/trade/module/nuvo-positions'
import CreateOrder from '@/components/trade/module/createOrder'
import realtimePublic from '@/components/trade/services/ws.realtimePublic'
import realtimePrivate from '@/components/trade/services/ws.realtimePrivate'
import { WS_TOPIC_orderBook } from '@/components/trade/constant'
import useUpdateOrderBookData from '@/components/trade/utils/hooks/updateOrderBookByWS'
import {
  colCount,
  getOrderModuleSide,
  marginWidth,
  minWindowWidth,
  modulePadding,
  rightModuleWidth,
  rowHeight,
  useLayoutControl,
} from '@/components/trade/utils/hooks/layoutControl'
import usePageSize from '@/components/trade/utils/hooks/pageResize'
import { useDragX } from '@/components/trade/utils/hooks/dragX'
import { useVisibilityChange } from '@/components/trade/utils/hooks/visibilitychange'
import usePairStore from '@/models/usePairStore'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

function TradePage() {
  const { isMobile } = useEnvironmentDetection()
  const navigate = useNavigate()
  const { symbol: symbolParam } = useParams()
  const [searchParams] = useSearchParams()
  const pair = usePairStore((state) => state.pair)
  const pairList = usePairStore((state) => state.pairList)
  const pairId = usePairStore((state) => state.pairId)
  const setPairId = usePairStore((state) => state.setPairId)
  const setSellOnePrice = usePairStore((state) => state.setSellOnePrice)
  const setBuyOnePrice = usePairStore((state) => state.setBuyOnePrice)

  const [orderModuleSide, setOrderModuleSide] = useState(() => getOrderModuleSide()) // 下单模块位置 'right' | 'left'

  const rightModuleRef = useRef(null)
  // grid布局宽度
  const [windowWidth, windowHeight] = usePageSize()
  const layoutWidth = useMemo(() => {
    return windowWidth < minWindowWidth ? minWindowWidth : windowWidth - rightModuleWidth
  }, [windowWidth])
  // 下单区拖拽左右定位逻辑
  const { dragMoveX, dragStatus, setDragStatus } = useDragX({
    side: `to-${orderModuleSide === 'right' ? 'left' : 'right'}`,
    maxX: 100,
  })
  const { layoutConfig } = useLayoutControl({
    windowHeight,
    orderModuleDragStatus: dragStatus,
    setOrderModuleDragStatus: setDragStatus,
    orderModuleSide,
    setOrderModuleSide,
  })

  // 下单区动态样式
  const orderModuleStyle = useMemo(() => {
    const style = {}
    if (orderModuleSide === 'right') {
      style.right = `${dragStatus === 'init' ? 0 : -dragMoveX}px`
    } else {
      style.left = `${dragStatus === 'init' ? modulePadding : dragMoveX}px`
    }
    return style
  }, [orderModuleSide, dragMoveX, dragStatus])

  // 拖拽grid区动态样式
  // const gridLayoutStyle = useMemo(() => {
  //   const style = {}
  //   if (layoutH) {
  //     style.height = layoutH + 'px'
  //   }
  //   if (orderModuleSide === 'right') {
  //     style.left = `${dragStatus === 'init' ? 0 : -dragMoveX}px`
  //   } else {
  //     style.marginLeft = `${rightModuleWidth}px`
  //     style.right = `${dragStatus === 'init' ? 0 : dragMoveX}px`
  //   }
  //   return style
  // }, [orderModuleSide, dragMoveX, dragStatus, layoutH])

  // 当前币对名称
  const symbol = useMemo(() => {
    return symbolParam || pair.pairInPath
  }, [symbolParam, pair.pairInPath])

  useEffect(() => {
    if (!symbolParam) {
      navigate(`/trade/${pair.pairInPath || pairList[0]?.pairInPath}?${searchParams.toString()}`, {
        replace: true,
      })
    }
  }, [symbolParam, navigate, pair.pairInPath, pairList, searchParams])

  // orderBook订阅
  const orderBookTopic = useMemo(() => {
    return pairId ? WS_TOPIC_orderBook(pairId) : ''
  }, [pairId])

  const [{ buyList, sellList, maxTotal }] = useUpdateOrderBookData(orderBookTopic, 1)
  useEffect(() => {
    if (pairList.length > 0 && symbol) {
      const pairInfo = pairList.find((x) => {
        return x?.pairInPath === symbol.toUpperCase()
      })
      if (pairInfo) {
        setPairId(pairInfo.pairId)
      }
    }
  }, [pairList, setPairId, symbol])

  const handleVisibilityHide = useCallback(() => {
    realtimePublic.stop()
    realtimePrivate.stop()
  }, [])

  const handleVisibilityShow = useCallback(() => {
    realtimePublic.reConnect()
    realtimePrivate.reConnect()
  }, [])

  useVisibilityChange({
    duration: 600,
    handleHide: handleVisibilityHide,
    handleShow: handleVisibilityShow,
  })

  useEffect(() => {
    setSellOnePrice(Number(sellList[0]?.price || 0))
    setBuyOnePrice(Number(buyList[0]?.price || 0))
  }, [sellList, setSellOnePrice, buyList, setBuyOnePrice])

  if (isMobile) {
    return <LayoutMobile buyList={buyList} sellList={sellList} />
  }

  return (
    <div className="page-trade">
      <Header />
      <div className="view-main">
        <GridLayout
          className="view-main-left"
          isBounded={true}
          layout={layoutConfig}
          cols={colCount}
          rowHeight={rowHeight}
          width={layoutWidth}
          margin={[marginWidth, marginWidth]}
          containerPadding={[16, 4]}
          isDraggable={false}
          isResizable={false}
        >
          <div key="chart">
            <Chart buyList={buyList} sellList={sellList} />
          </div>
          <div key="history">
            <History buyList={buyList} sellList={sellList} maxTotal={maxTotal} />
          </div>
          <div key="form">
            <NuvoPositions />
          </div>
          <div key="order">
            <div
              ref={rightModuleRef}
              className="view-main-right com-scroll-bar"
              style={orderModuleStyle}
            >
              <CreateOrder />
            </div>
          </div>
        </GridLayout>
      </div>

      <AcknowledgeTerms />
    </div>
  )
}

export default TradePage
