import { useCallback, useEffect, useMemo, useState } from 'react'

import { getStoreItem, rmStoreItem, setStoreItem } from '@/components/trade/utils/funcs/tradeStore'

const layoutStoreKey = 'trade.layout' // 本地存储布局
const orderModuleSideKey = 'trade.orderModule.side' // 本地存储 下单面板处于哪里
if (!getStoreItem('resetLayout_new')) {
  rmStoreItem(layoutStoreKey)
  rmStoreItem(orderModuleSideKey)
  setStoreItem('resetLayout_new', true)
}
const headerHeight = 48 + 56 // layout以上高度，头部 + symbolInfo
const footerHeight = 40 // layout以下高度
const minHistoryH = 6 // history最小高度
const maxHistory = 28 // history最大高度 显示 25 * 2 条数据
const initialHistoryH = 12 // history初始高度 13 * 48 - 4，数据条数 13 - 3
const initialFormH = 10 // 表单区初始高度 5 * 48 - 4
export const minWindowWidth = 1440 // 页面最小宽度
export const rowHeight = 44 // 1单位高度，实际为 44 + 4 = 48px
export const colCount = 20 // 宽度 12等分
export const marginWidth = 4 // 模块间隔
export const rightModuleWidth = 0 // 右侧整体宽度
export const modulePadding = 4 // 模块内padding，计算宽度值时要减去

const getDefaultLayout = () => {
  // const rowRealHeight = rowHeight + marginWidth
  // let layoutInitHeight = window.innerHeight - headerHeight - footerHeight // 窗口可用内初始可用layout高度
  // let currentHistoryH = Math.round(layoutInitHeight / rowRealHeight - initialFormH)
  // currentHistoryH = currentHistoryH < initialHistoryH ? initialHistoryH : currentHistoryH

  return [
    {
      w: 10,
      h: initialHistoryH,
      x: 0,
      y: 0,
      i: 'chart',
      minW: 10,
      minH: minHistoryH,
      maxH: maxHistory,
    },
    {
      w: 5,
      h: initialHistoryH,
      x: 10,
      y: 0,
      i: 'history',
      minW: 4,
      maxW: 8,
      minH: minHistoryH,
      maxH: maxHistory,
    },
    {
      w: 15,
      h: initialFormH,
      x: 0,
      y: initialHistoryH,
      i: 'form',
      minW: 8,
      minH: 3,
      maxH: 16,
    },
    {
      w: 5,
      h: initialFormH + initialHistoryH,
      x: 16,
      y: 0,
      i: 'order',
      minW: 4,
      maxW: 6,
      minH: 6,
      maxH: 24,
    },
  ]
}
export const defaultOrderSide = 'right'
// 获取初始layout配置
export function getInitialLayoutConfig() {
  // const storyStr = getStoreItem(layoutStoreKey)
  // return storyStr ? storyStr : getDefaultLayout()
  return getDefaultLayout()
}
export function getOrderModuleSide() {
  return getStoreItem(orderModuleSideKey) || defaultOrderSide
}
export function storeOrderModuleSide(side) {
  setStoreItem(orderModuleSideKey, side)
}
export function useLayoutControl({
  windowHeight,
  orderModuleDragStatus,
  setOrderModuleDragStatus,
  orderModuleSide,
  setOrderModuleSide,
}) {
  const [layoutConfig, setLayoutConfig] = useState(() => getInitialLayoutConfig()) // grid布局配置
  const [layoutDone, setLayoutDone] = useState(false)
  const historyLayoutH = useMemo(() => {
    const historyLayout = layoutConfig.find((item) => item.i === 'history')

    return historyLayout.h
  }, [layoutConfig])

  const layoutH = useMemo(() => {
    const rowRealHeight = rowHeight + marginWidth
    let layoutInitHeight = window.innerHeight - headerHeight - footerHeight // 窗口可用内初始可用layout高度
    // 计算layout配置内最大高度：y值最大的项 + 该项高度，y值最大项可能有多个，此时取各项的 y+h 最大值
    let layoutH = 0
    if (layoutConfig) {
      const lowerItemsH = []
      layoutConfig.forEach((item) => {
        lowerItemsH.push(item.y + item.h)
      })
      layoutH = Math.max(...lowerItemsH)
    }
    const layoutHeight = layoutH * rowRealHeight + marginWidth
    layoutInitHeight = Math.floor(layoutInitHeight / rowRealHeight) * rowRealHeight + marginWidth
    return layoutInitHeight < layoutHeight ? layoutHeight : layoutInitHeight
  }, [layoutConfig, windowHeight])

  useEffect(() => {
    const storyStr = getStoreItem(layoutStoreKey)
    if (!storyStr) {
      handleLayoutChange(getDefaultLayout(), 'isAuto')
    }
  }, [windowHeight])

  // layout变化、初始时也会触发
  const handleLayoutChange = useCallback(
    (layout, isAuto) => {
      if (isAuto) {
        setLayoutConfig(layout)
      } else if (layoutDone) {
        setLayoutConfig(layout)
        setStoreItem(layoutStoreKey, layout)
      }
    },
    [layoutDone],
  )
  // 有拖拽行为触发
  const handleDropLayout = useCallback(() => {
    if (!layoutDone) {
      setLayoutDone(true)
    }
  }, [layoutDone])

  const handleResetLayout = useCallback(() => {
    setLayoutConfig(getDefaultLayout())
    setOrderModuleSide(defaultOrderSide)
    rmStoreItem(layoutStoreKey)
    rmStoreItem(orderModuleSideKey)
  }, [])

  // 下单模块拖拽完成
  useEffect(() => {
    if (orderModuleDragStatus === 'done') {
      const newSide = orderModuleSide === 'right' ? 'left' : 'right'
      setOrderModuleSide(newSide)
      setOrderModuleDragStatus('init')
      storeOrderModuleSide(newSide)
    }
  }, [orderModuleSide, orderModuleDragStatus])

  return {
    layoutConfig,
    setLayoutConfig,
    layoutH,
    historyLayoutH,
    orderModuleSide,
    layoutDone,
    handleLayoutChange,
    handleDropLayout,
    handleResetLayout,
  }
}
