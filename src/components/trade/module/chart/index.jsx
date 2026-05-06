import { useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import NavBar from '../../components/navBar/navBar'
import { ENUM_chart, TYPE_chart } from '../../constant'

import TradingView from './tradingview'
import Depth from './depth'

export default function Chart({ buyList, sellList }) {
  const { t } = useTranslation()
  const [chartIdx, setChartIdx] = useState(ENUM_chart.kline)
  const navList = useMemo(() => TYPE_chart.map((item) => t(item)), [t])

  const handleNavChange = useCallback((idx) => {
    setChartIdx(idx)
  }, [])

  return (
    <div className="view-port-chart">
      <div className="draggable-module-ctr">
        <NavBar list={navList} currentIdx={chartIdx} onChange={handleNavChange} />
        <div className="draggable-module" />
      </div>

      <div
        className={`nav-detail-ctr detail-tv nav-detail-ctr-left${
          chartIdx === ENUM_chart.kline ? '' : '-hide'
        }`}
      >
        <TradingView show={chartIdx === ENUM_chart.kline} />
      </div>
      <div
        className={`nav-detail-ctr nav-detail-ctr-right${
          chartIdx === ENUM_chart.depth ? '' : '-hide'
        }`}
      >
        <Depth show={chartIdx === ENUM_chart.depth} buyList={buyList} sellList={sellList} />
      </div>
    </div>
  )
}
