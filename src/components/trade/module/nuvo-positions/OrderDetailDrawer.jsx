import { useState, useMemo } from 'react'
import { Drawer, Typography, IconButton, Stack, Chip, TablePagination } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'

import OrderItem from './OrderItemMobile'

import Empty from '@/components/basc-components/Empty'
import TokenLogo from '@/components/public/tokenLogo'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import formatPriceUI from '@/utils/pairPriceDiget'
import { nuvo } from '@/utils/nuvo'
import { getPair } from '@/utils/pair'
import { fetchOrderDetail } from '@/apis'

const OrderDetail = ({ order }) => {
  const { t } = useTranslation()
  return (
    <Stack direction="column" gap={1} sx={{ p: 2, borderTop: '1px solid #262626' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem label={t('table.filled')} value={order.filled} />
        <OrderItem label={t('table.filledPrice')} value={order.filledPrice} right />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem label={t('table.filledValue')} value={order.filledValue} />
        <OrderItem label={t('public.fee')} value={order.fee} right />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem
          label={t('table.rebateFee')}
          value={order.rebateFee}
          couponsName={order.couponName}
          couponsId={order.couponId}
        />
        <OrderItem label={t('table.role')} value={order.role} right />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem label={t('table.chainStatus')} value={order.chainStatus} />
        <OrderItem label={t('table.orderId')} value={order.orderId} copy={order.id} right />
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <OrderItem label={t('table.orderTime')} value={order.orderTime} left />
      </Stack>
    </Stack>
  )
}

export default function OrderDetailDrawer({ open, onClose, order }) {
  const { t } = useTranslation()

  const [pageSize, setPageSize] = useState(10)
  const [current, setCurrent] = useState(1)

  const { data: { list, totalCounts } = {} } = useQuery({
    queryKey: ['orderDetail', order.orderId, current, pageSize],
    queryFn: () => fetchOrderDetail({ orderId: order.orderId, pageSize, pageNum: current }),
    enabled: open && !!order.orderId,
  })

  const orders = useMemo(() => {
    const pair = getPair(order.pairId)
    return list?.map((e) => ({
      ...e,
      filled: formatPrecisionUI(nuvo.formatUnits(e.quantity, pair.tokenADecimals), 0),
      filledPrice: formatPriceUI(e.price, e.pairId, 18) + ' ' + pair.tokenBSymbol,
      filledValue: nuvo.usd(
        nuvo.mul(nuvo.formatUnits(e.quantity, pair.tokenADecimals), nuvo.formatUnits(e.price)),
      ),
      fee: formatPriceUI(e.tradeFee, e.pairId, 18) + ' ' + pair.tokenBSymbol,
      rebateFee: formatPriceUI(e.rebateFee, e.pairId, 18) + ' ' + pair.tokenBSymbol,
      role: t(`table.${e.tradeRole.toLowerCase()}`),
      chainStatus: t(`order.${e.orderStatus.toLowerCase()}`),
      orderId: e.id.slice(0, 4) + '...' + e.id.slice(-4),
      orderTime: dayjs(Number(e.tradeTime)).format('YYYY-MM-DD HH:mm:ss'),
    }))
  }, [list, order.pairId, t])

  return (
    <Drawer anchor="bottom" open={open} onClose={onClose} PaperProps={{ sx: { minHeight: 283 } }}>
      <Typography fontSize={20} sx={{ p: 2 }}>
        {t('trade.tradeDetails')}
      </Typography>
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={(theme) => ({
          position: 'absolute',
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>

      <Stack direction="row" alignItems="center" gap={1} sx={{ p: 2 }}>
        <TokenLogo pairId={order.pairId} type="small" />
        <Typography fontSize={16} fontWeight={500}>
          {order.pair}
        </Typography>
        <Chip
          label={t(`public.${order.orderType}`)}
          size="small"
          color={order.orderType === 'buy' ? 'success' : 'error'}
          sx={{
            borderRadius: '4px',
            height: '16px',
            '& .MuiChip-label': {
              display: 'block',
              padding: '0 4px',
              lineHeight: 1,
              fontSize: 12,
              fontWeight: 500,
            },
          }}
        />
      </Stack>

      <Stack direction="column" gap={2}>
        {orders?.map((e) => (
          <OrderDetail order={e} key={e.orderId} />
        ))}
      </Stack>

      {totalCounts > 0 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50, 100]}
          component="div"
          count={totalCounts}
          rowsPerPage={pageSize}
          page={current - 1}
          onPageChange={(_, page) => setCurrent(page + 1)}
          onRowsPerPageChange={(e) => {
            setPageSize(e.target.value)
            setCurrent(1)
          }}
          sx={{ mt: 0 }}
        />
      )}

      {orders?.length === 0 && (
        <Stack direction="column" alignItems="center" justifyContent="center" sx={{ p: 2 }}>
          <Empty />
        </Stack>
      )}
    </Drawer>
  )
}
