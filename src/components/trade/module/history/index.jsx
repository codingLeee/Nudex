import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import NavBar from '../../components/navBar/navBar'
import { ENUM_history, TYPE_history } from '../../constant'

import OrderBook from './orderBook'
import RecentTrades from './recentTrades'

export default function History({ buyList, sellList, activeOrders, maxTotal }) {
  const [chartIdx, setChartIdx] = useState(ENUM_history.orderBook)
  const { t } = useTranslation()
  const navList = useMemo(() => TYPE_history.map((item) => t(item)), [t])

  return (
    <div className="view-port-history">
      <div className="draggable-module-ctr">
        <NavBar list={navList} currentIdx={chartIdx} onChange={setChartIdx} />
      </div>
      <div
        className={
          chartIdx === ENUM_history.orderBook
            ? 'nav-detail-ctr nav-detail-ctr-left'
            : 'nav-detail-ctr nav-detail-ctr-left-hide'
        }
      >
        <OrderBook
          show={chartIdx === ENUM_history.orderBook}
          buyList={buyList}
          sellList={sellList}
          activeOrders={activeOrders}
          maxTotal={maxTotal}
        />
      </div>
      <div
        className={
          chartIdx === ENUM_history.recentTrades
            ? 'nav-detail-ctr nav-detail-ctr-right'
            : 'nav-detail-ctr nav-detail-ctr-right-hide'
        }
      >
        <RecentTrades show={chartIdx === ENUM_history.recentTrades} />
      </div>
    </div>
  )
}
