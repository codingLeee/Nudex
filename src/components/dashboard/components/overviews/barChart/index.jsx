import { useCallback, useEffect, useState } from 'react'
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
} from 'recharts'

import './style.scss'
import { toLargeUnitString } from '@/components/trade/utils/funcs'
import { useLanguage } from '@/language'

const barColor = '#FED702'
const lineColor = '#FF007A'
const txtColor = '#7F8083'
const gridColor = '#45464B'
export default function BarChart({ dataList, xAxisKey, barChartKey, lineChartKey, className }) {
  const multiLanguage = useLanguage()
  const [chartWidth, setChartWidth] = useState(0)
  const [chartId] = useState(Math.random().toString(16).substring(2, 10))
  const yValueFormatter = useCallback((value) => {
    return `${toLargeUnitString(value, 1)} USD`
  }, [])
  const CustomTooltip = (props) => {
    const { payload } = props
    if (!payload || !payload.length) return null
    const payloadItem = payload[0].payload
    if (!payloadItem) return null
    return (
      <div className="bar-tips-ctr">
        <div className="bar-tips-item">
          <span>{multiLanguage('dayVolume')}</span>
          <span className="bar-tips-value">{yValueFormatter(payloadItem[barChartKey])}</span>
        </div>
        <div className="bar-tips-item line-color">
          <span>{multiLanguage('totalVolume')}</span>
          <span className="bar-tips-value">{yValueFormatter(payloadItem[lineChartKey])}</span>
        </div>
        <div className="bar-tips-item line-date">
          <span>{multiLanguage('date_overview')}</span>
          <span className="bar-tips-value">{payloadItem.tipsDate}</span>
        </div>
      </div>
    )
  }
  // 尺寸变化
  useEffect(() => {
    const chartCtr = document.getElementById(chartId)
    let resizeObserver = null
    if (window.ResizeObserver && chartCtr) {
      resizeObserver = new ResizeObserver((entries) => {
        if (window.requestAnimationFrame) {
          window.requestAnimationFrame(() => {
            entries.forEach((entry) => {
              const { clientWidth } = entry.target
              setChartWidth(clientWidth)
            })
          })
        } else {
          entries.forEach((entry) => {
            const { clientWidth } = entry.target
            setChartWidth(clientWidth)
          })
        }
      })

      resizeObserver.observe(chartCtr)
    }
    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
    }
  }, [chartId])

  return (
    <div className={`x-bar-chart-ctr${className ? ` ${className}` : ''}`} id={chartId}>
      {/*<div className="bar-chart-title">{title}</div>*/}
      <ComposedChart
        width={chartWidth}
        height={274.5}
        data={dataList}
        margin={{
          top: 14,
          right: 10,
          bottom: 0,
          left: 14,
        }}
      >
        <CartesianGrid stroke={gridColor} vertical={false} />
        <XAxis dataKey={xAxisKey} tick={{ fill: txtColor, fontSize: 12 }} />
        <YAxis
          yAxisId="left"
          tick={{ fill: txtColor, fontSize: 12 }}
          tickFormatter={yValueFormatter}
        />
        <YAxis
          orientation="right"
          yAxisId="right"
          tick={{ fill: txtColor, fontSize: 12 }}
          tickFormatter={yValueFormatter}
        />
        <ChartTooltip
          content={<CustomTooltip />}
          cursor={{ stroke: 'rgba(255, 255, 255, 0.3)', strokeWidth: 1 }}
        />
        <Bar yAxisId="left" dataKey={barChartKey} barSize={20} fill={barColor} />
        <Line yAxisId="right" type="linear" dot={false} dataKey={lineChartKey} stroke={lineColor} />
      </ComposedChart>
    </div>
  )
}
