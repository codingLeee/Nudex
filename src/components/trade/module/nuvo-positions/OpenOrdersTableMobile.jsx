import { Stack, Button, TablePagination } from '@mui/material'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'

import OrderItem from './OrderItemMobile'

import { cancelOrderById } from '@/apis'
import TokenLogo from '@/components/public/tokenLogo'
import NudexPair from '@/components/basc-components/NudexPair'
import Empty from '@/components/basc-components/Empty'
import useUserStore from '@/models/useUserStore'
import useToast from '@/hooks/useToast'
import useOpenOrderList from '@/hooks/useOpenOrderList'

const OpenOrder = ({ order }) => {
  const { t } = useTranslation()
  const toast = useToast()
  const initDexAssets = useUserStore((state) => state.initDexAssets)

  const cancelOrder = async (order) => {
    const success = await cancelOrderById(order.orderId).catch((err) => {
      toast.error(err.msg)
    })

    if (success) {
      initDexAssets()
      toast.success('cancel order success.')
    }
  }

  return (
    <Stack direction="column" gap={1} sx={{ p: 2, borderBottom: '1px solid #262626' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" alignItems="center" gap={1}>
          <TokenLogo pairId={order.pairId} type="small" />
          <NudexPair pairId={order.pairId} />
        </Stack>

        <Button size="small" variant="text" onClick={() => cancelOrder(order)} sx={{ mr: -1 }}>
          {t('trade.cancel')}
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
      <OrderItem
        label={t('table.orderTime')}
        value={dayjs(Number(order.createTime)).format('YYYY-MM-DD HH:mm:ss')}
      />
    </Stack>
  )
}

export default function OpenOrdersTableMobile({ currentOnly, setTotal }) {
  const [current, setCurrent] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const { orderList, total } = useOpenOrderList({ pageSize, pageNum: current, currentOnly })

  useEffect(() => {
    setTotal(total)
  }, [setTotal, total])

  useEffect(() => {
    setCurrent(1)
  }, [currentOnly])

  return (
    <>
      {orderList.map((order) => (
        <OpenOrder key={order.orderId} order={order} />
      ))}

      {orderList.length === 0 && (
        <Stack direction="row" alignItems="center" justifyContent="center">
          <Empty />
        </Stack>
      )}

      {orderList.length > 0 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50, 100]}
          component="div"
          count={total}
          rowsPerPage={pageSize}
          page={current - 1}
          onPageChange={(_, page) => setCurrent(page + 1)}
          onRowsPerPageChange={(e) => {
            setPageSize(e.target.value)
            setCurrent(1)
          }}
        />
      )}
    </>
  )
}
