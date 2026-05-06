import { useState, useCallback } from 'react'

import DateRangePicker from '@/components/dashboard/components/datePicker'
import { getTimeQuantum } from '@/components/dashboard/utils'
import ReferralCodeTable from '@/components/affiliate-portal/my-performance/ReferralCodeTable'

const MyPerformanceReferralCode = () => {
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
      <h1>Referral Code</h1>
      <div className="range-box">
        <div className="range-box-title">Date Range</div>
        <DateRangePicker onDateChange={handleDateChange} startTime={startTime} endTime={endTime} />
      </div>
      <ReferralCodeTable />
    </div>
  )
}

export default MyPerformanceReferralCode
