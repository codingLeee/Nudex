import { useCallback, useEffect } from 'react'

export default function useGenChartLines({
  chartReady,
  chartRef,
  positionList,
  activeOrderList,
  conditionalOrderList,
}) {
  const createOrderLine = useCallback(
    ({ id, text, size, price, side, onCancel, onMove, unrealisedPnl, closeTxt }, type) => {
      chartRef.current?.createOrderLine(
        {
          id,
          price,
          side,
          quantity: size,
          txt: text,
          unrealisedPnl,
          closeTxt,
          onCancel: onCancel
            ? (line) => {
                onCancel(line)
              }
            : () => {},
          onMove: onMove
            ? (line, newPrice) => {
                onMove(newPrice, line)
                if (type === 'positions') {
                  setTimeout(() => {
                    line.setPrice(price)
                  }, 1000)
                }
              }
            : () => {},
        },
        type,
      )
    },
    [],
  )
  const createOrderLines = useCallback((orderLines, type) => {
    if (orderLines.length) {
      chartRef.current?.dealWithDirtyOrderLines(orderLines, type)
      orderLines.reverse().forEach((orderOptions) => {
        createOrderLine(orderOptions, type)
      })
    } else {
      try {
        chartRef.current.removeAllOrderLines(type)
      } catch (e) {
        console.log('--error--', e)
      }
    }
  }, [])
  // 仓位线暂时使用活动单代替,方法保留
  // const createPositionLines = useCallback((positionLines) => {
  //   if (positionLines.length) {
  //     chartRef.current.dealWithDirtyPositionLines(positionLines)
  //     positionLines.forEach(
  //       ({ id, price, side, size, text, unrealisedPnl, onClose, onReverse, onModify }) => {
  //         chartRef.current.createPositionLine({
  //           id,
  //           price,
  //           side,
  //           txt: text,
  //           quantity: size,
  //           unrealisedPnl,
  //           onClose,
  //           onReverse,
  //           onModify,
  //         })
  //       },
  //     )
  //   } else {
  //     chartRef.current.removeAllPositionLines()
  //   }
  // }, [])
  // 仓位线
  useEffect(() => {
    if (chartReady) {
      createOrderLines(positionList, 'positions')
    }
  }, [chartReady, positionList])
  // 活动单
  useEffect(() => {
    if (chartReady) {
      createOrderLines(activeOrderList, 'activeOrder')
    }
  }, [chartReady, activeOrderList])
  // 条件单
  useEffect(() => {
    if (chartReady) {
      createOrderLines(conditionalOrderList, 'conditionalOrder')
    }
  }, [chartReady, conditionalOrderList])
}
