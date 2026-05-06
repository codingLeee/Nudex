import { useMemo, useState, useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './index.scss'
import { Select, MenuItem, Stack, Box } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

import DateRangePicker from '@/components/dashboard/components/datePicker'
import MobileFilterDate from '@/components/dashboard/components/MobileFilterDate'
import { getPair } from '@/utils/pair'
import usePairStore from '@/models/usePairStore'
import { getTimeQuantum } from '@/components/dashboard/utils'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import Icon from '@/components/public/icon'

export default function OrderFilters({ onFilterChange }) {
  const { t } = useTranslation()
  const pairList = usePairStore((state) => state.pairList)
  const { isMobile } = useEnvironmentDetection()

  const [pairId, setPairId] = useState('all')
  const [status, setStatus] = useState('all')
  const { start, end } = getTimeQuantum()
  const [startTime, setStartTime] = useState(start)
  const [endTime, setEndTime] = useState(end)

  const pairOptions = useMemo(() => {
    return [
      { value: t('dashboard.allTokenPair'), id: 'all' },
      ...pairList.map((pair) => ({
        value: getPair(pair.pairId).pair,
        id: pair.pairId,
      })),
    ]
  }, [pairList, t])

  const statusOptions = useMemo(() => {
    return [
      { value: t('order.all'), id: 'all' },
      { value: t('order.committed'), id: 'committed' },
      { value: t('order.filled'), id: 'filled' },
      { value: t('order.part_filled'), id: 'part_filled' },
      { value: t('order.canceled'), id: 'canceled' },
      { value: t('order.pending'), id: 'pending' },
      { value: t('order.failed'), id: 'failed' },
    ]
  }, [t])

  const handleDateChange = useCallback((dates) => {
    const date1 = dates[0]
    const date2 = dates[1]
    setStartTime(new Date(date1))
    setEndTime(new Date(date2))
  }, [])

  useEffect(() => {
    onFilterChange({ pairId, status, startTime, endTime })
  }, [pairId, status, startTime, endTime])

  return (
    <Stack direction="row" alignItems="center" gap={2} sx={{ pl: 2.5, mb: { xs: 0, sm: 3 } }}>
      <Select
        value={pairId}
        onChange={(event) => setPairId(event.target.value)}
        IconComponent={ExpandMoreIcon}
        sx={{ height: 34, fontSize: { xs: 12, sm: 14 } }}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: '60vh', // 设置最大高度
            },
          },
        }}
      >
        {pairOptions.map((item) => (
          <MenuItem key={item.id} value={item.id}>
            {item.value}
          </MenuItem>
        ))}
      </Select>
      <Select
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        IconComponent={ExpandMoreIcon}
        sx={{ height: 34, fontSize: { xs: 12, sm: 14 } }}
      >
        {statusOptions.map((item) => (
          <MenuItem key={item.id} value={item.id}>
            {item.value}
          </MenuItem>
        ))}
      </Select>
      {isMobile ? (
        <Box
          sx={{
            marginLeft: 'auto',
            marginRight: 2.5,
          }}
        >
          <MobileFilterDate onchange={handleDateChange}>
            <Icon name="Filter" width={20} height={20} />
          </MobileFilterDate>
        </Box>
      ) : (
        <DateRangePicker
          onDateChange={handleDateChange}
          startTime={startTime}
          endTime={endTime}
          maxDate={end}
        />
      )}
    </Stack>
  )
}
