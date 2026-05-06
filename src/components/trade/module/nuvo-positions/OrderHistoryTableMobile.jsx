import { useCallback, useState, useEffect } from 'react'
import { Button, TablePagination, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

import OrderDetailDrawer from './OrderDetailDrawer'
import OrderFilters from './OrderFilters'
import OrderItem from './OrderItemMobile'

import TokenLogo from '@/components/public/tokenLogo'
import NudexPair from '@/components/basc-components/NudexPair'
import Empty from '@/components/basc-components/Empty'
import usePairStore from '@/models/usePairStore'
import useOrderHistory from '@/hooks/useOrderHistory'

const OrderHistory = ({ order, bindOrder }) => {
  const { t } = useTranslation()
  return (
    <Stack direction="column" gap={1} sx={{ p: 2, borderBottom: '1px solid #262626' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" alignItems="center" gap={1}>
          <TokenLogo pairId={order.pairId} type="small" />
          <NudexPair pairId={order.pairId} />
        </Stack>

        <Button
          size="small"
          variant="text"
          sx={{ color: '#fff' }}
          onClick={() => bindOrder(order)}
          endIcon={<ChevronRightIcon />}
        >
          {t(`order.${order.status}`)}
        </Button>
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem
          label={t('table.type')}
          value={`${t(`trade.${order.tradeType}`)} ${t(`public.${order.orderType}`)}`}
          color={order.orderType === 'buy' ? 'success' : 'error'}
        />
        <OrderItem
          label={t('table.price')}
          value={order.tradeType === 'market' ? t(`trade.market`) : order.price}
          right
        />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem
          label={t('table.fillTotal')}
          value={`${order.filledQuantity} / ${order.quantity}`}
        />
        <OrderItem
          label={t('table.fillOrder')}
          value={`${order.filledValue} / ${order.value}`}
          right
        />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem
          label={t('table.orderId')}
          value={`${order.orderId.slice(0, 4)}...${order.orderId.slice(-4)}`}
          copy={order.orderId}
        />
        <OrderItem
          label={t('table.orderTime')}
          value={dayjs(Number(order.createTime)).format('YYYY-MM-DD HH:mm:ss')}
          right
        />
      </Stack>
    </Stack>
  )
}

export default function OrderHistoryTableMobile({ currentOnly, showFilter }) {
  const [openDrawer, setOpenDrawer] = useState(false)
  const [order, setOrder] = useState({})
  const pairId = usePairStore((state) => state.pairId)
  const [pageNum, setPageNum] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [filter, setFilter] = useState({
    pairId: undefined,
    status: undefined,
    startTime: undefined,
    endTime: undefined,
  })

  const { orderList, total } = useOrderHistory({
    pageSize,
    pageNum,
    currentOnly,
    filter,
  })

  const handleFilterChange = useCallback((params) => {
    setFilter(params)
  }, [])

  const bindOrder = useCallback((order) => {
    setOpenDrawer(true)
    setOrder(order)
  }, [])

  useEffect(() => {
    setPageNum(1)
  }, [filter, currentOnly, pairId])

  return (
    <>
      {showFilter && <OrderFilters onFilterChange={handleFilterChange} />}

      {orderList.map((order) => (
        <OrderHistory key={order.orderId} order={order} bindOrder={bindOrder} />
      ))}

      {orderList.length === 0 && (
        <Stack direction="row" alignItems="center" justifyContent="center">
          <Empty />
        </Stack>
      )}

      {total > 0 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50, 100]}
          component="div"
          count={total}
          rowsPerPage={pageSize}
          page={pageNum - 1}
          onPageChange={(_, page) => setPageNum(page + 1)}
          onRowsPerPageChange={(e) => {
            setPageSize(e.target.value)
            setPageNum(1)
          }}
        />
      )}

      <OrderDetailDrawer open={openDrawer} onClose={() => setOpenDrawer(false)} order={order} />
    </>
  )
}
