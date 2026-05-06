import { useState, useCallback } from 'react'

import DateRangePicker from '@/components/dashboard/components/datePicker'
import { getTimeQuantum } from '@/components/dashboard/utils'
import OverviewTable from '@/components/affiliate-portal/commissions/OverviewTable'
import DetailsTable from '@/components/affiliate-portal/commissions/DetailsTable'

const Commissions = () => {
  const { start, end } = getTimeQuantum()
  const [startTime, setStartTime] = useState(start)
  const [endTime, setEndTime] = useState(end)
  const handleDateChange = useCallback((dates) => {
    const date1 = dates[0]
    const date2 = dates[1]
    setStartTime(new Date(date1))
    setEndTime(new Date(date2))
  }, [])

  return (
    <div className="affiliate-portal">
      <h1>Commissions</h1>
      <div className="range-box">
        <div className="range-box-title">Date Range</div>
        <DateRangePicker onDateChange={handleDateChange} startTime={startTime} endTime={endTime} />
      </div>
      <OverviewTable />
      <DetailsTable />
    </div>
  )
}

export default Commissions
