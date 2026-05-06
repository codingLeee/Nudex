import { useEffect, useMemo, useState } from 'react'

import { armColorToRgba } from '@/components/trade/utils/funcs'

const toFixed = (num, count = 0) => num.toFixed(count)
export default function TrendLine({ dataList, options }) {
  const {
    width = 136,
    height = 38,
    strokeWidth = 1,
    strokeColor = '#24AE64',
    paddingBottom = 5,
    lineMarginTop = 2,
  } = options || {}
  const background = useMemo(() => {
    return [
      { offset: '0%', color: armColorToRgba(strokeColor || '#24AE64', 0.3), opacity: '1' },
      { offset: '100%', color: 'rgba(0, 0, 0, 0)', opacity: '0' },
    ]
  }, [strokeColor])
  const [finalPath, setFinalPath] = useState('')
  const [gradientId] = useState(Math.random().toString(36).slice(2))
  useEffect(() => {
    if (dataList.length) {
      let stopDataList
      const maxData = Math.max(...dataList) || 0
      const minData = Math.min(...dataList) || 0
      const maxStop = height - (paddingBottom > 1 ? paddingBottom : 1) - lineMarginTop
      if (maxData !== minData) {
        const gap = maxData - minData
        stopDataList = dataList.map((stop) =>
          toFixed(maxStop - ((stop - minData) / gap) * maxStop + lineMarginTop, 2),
        )
      } else {
        stopDataList = [
          maxStop > dataList[0] ? maxStop - dataList[0] + lineMarginTop : lineMarginTop,
        ]
      }
      const step =
        stopDataList.length === 1 ? 0 : Number(toFixed(width / (stopDataList.length - 1), 2))
      const pathStart = `M-1 ${height}V${stopDataList[0]}`
      const pathEnd = `L${width + 1} ${stopDataList[stopDataList.length - 1]}V${height + 1} Z`
      const pathArray = stopDataList.map((n, index) => `L${toFixed(Number(index * step), 2)} ${n}`)
      setFinalPath(`${pathStart}${pathArray.join('')}${pathEnd}`)
    }
  }, [dataList, height, lineMarginTop, paddingBottom, width, strokeColor])
  return (
    <>
      {finalPath && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width - strokeWidth} ${height - strokeWidth}`}
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {Array.isArray(background) && (
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                {background.map((item, idx) => (
                  <stop
                    key={idx}
                    offset={item.offset}
                    style={{
                      stopColor: item.color,
                      stopOpacity: item.opacity || 1,
                    }}
                  />
                ))}
              </linearGradient>
            </defs>
          )}
          <path
            d={finalPath}
            fill={typeof background === 'string' ? background : `url(#${gradientId})`}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />
        </svg>
      )}
    </>
  )
}
