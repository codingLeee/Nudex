import { useState, useMemo } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Stack,
  Typography,
  Chip,
  Box,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
import { useQuery } from '@tanstack/react-query'
import { formatUnits } from 'viem'

import RebateFeeInfo from './RebateFeeInfo'

import Dialog from '@/components/public/dialog'
import TokenLogo from '@/components/public/tokenLogo'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import formatPriceUI from '@/utils/pairPriceDiget'
import { nuvo } from '@/utils/nuvo'
import Empty from '@/components/basc-components/Empty'
import { getPair } from '@/utils/pair'
import { fetchOrderDetail } from '@/apis'
import NudexCopy from '@/components/basc-components/NudexCopy'
import NudexTips from '@/components/basc-components/NudexTips'

export default function OrderDetailDialog({ show, onClose, order }) {
  const { t } = useTranslation()

  const [pageSize, setPageSize] = useState(10)
  const [current, setCurrent] = useState(1)

  const { data: { list, totalCounts } = {} } = useQuery({
    queryKey: ['orderDetail', order.orderId, current, pageSize],
    queryFn: () => fetchOrderDetail({ orderId: order.orderId, pageSize, pageNum: current }),
    enabled: show && !!order.orderId,
  })

  const orders = useMemo(() => {
    return list?.map((e) => ({
      ...e,
      pair: getPair(e.pairId),
    }))
  }, [list])

  return (
    <Dialog
      className="order-detail-dialog"
      show={show}
      maskBlur={true}
      title={t('trade.tradeDetails')}
      onClose={onClose}
    >
      <Box sx={{ width: { xs: '100%', md: 900 } }}>
        <Stack alignItems="center" direction="row" spacing={2} sx={{ my: 4, pl: 2 }}>
          <TokenLogo pairId={order.pairId} type="middle" />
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
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>{t('table.filled')}</TableCell>
                <TableCell>{t('table.filledPrice')}</TableCell>
                <TableCell>{t('table.filledValue')}</TableCell>
                <TableCell>{t('public.fee')}</TableCell>
                <TableCell>{t('table.rebateFee')}</TableCell>
                <TableCell>{t('table.role')}</TableCell>
                <TableCell>{t('table.chainStatus')}</TableCell>
                <TableCell>{t('table.orderId')}</TableCell>
                <TableCell>{t('table.orderTime')}</TableCell>
              </TableRow>
            </TableHead>
            {list && list.length > 0 ? (
              <TableBody>
                {orders.map((e, index) => (
                  <TableRow key={index}>
                    <TableCell className="token">
                      {formatPrecisionUI(nuvo.formatUnits(e.quantity, e.pair.tokenADecimals), 0)}
                    </TableCell>
                    <TableCell>
                      {formatPriceUI(e.price, e.pairId, 18)} {e.pair.tokenBSymbol}
                    </TableCell>
                    <TableCell>
                      {nuvo.usd(
                        nuvo.mul(
                          nuvo.formatUnits(e.quantity, e.pair.tokenADecimals),
                          nuvo.formatUnits(e.price),
                        ),
                      )}
                    </TableCell>
                    <TableCell>
                      {formatUnits(e.tradeFee, e.pair.tokenBDecimals)} {e.pair.tokenBSymbol}
                    </TableCell>
                    <TableCell>
                      <Stack direction={'row'} alignItems={'center'}>
                        <Typography>
                          {formatUnits(e.rebateFee, e.pair.tokenBDecimals)} {e.pair.tokenBSymbol}
                        </Typography>
                        {e.couponId && (
                          <NudexTips
                            minWidth={350}
                            content={
                              <RebateFeeInfo couponsName={e.couponName} couponsId={e.couponId} />
                            }
                          />
                        )}
                      </Stack>
                    </TableCell>
                    <TableCell>{t(`table.${e.tradeRole.toLowerCase()}`)}</TableCell>
                    <TableCell>{t(`order.${e.orderStatus.toLowerCase()}`)}</TableCell>
                    <TableCell>
                      <Stack direction="row" alignItems="center" gap={0.5}>
                        {e.id.slice(0, 4)}...{e.id.slice(-4)}
                        <NudexCopy text={e.id} size="small" />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      {dayjs(Number(e.tradeTime)).format('YYYY-MM-DD HH:mm:ss')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            ) : (
              <TableBody>
                <TableRow>
                  <TableCell colSpan="8">
                    <Empty className="w-full !bg-transparent " />
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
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
      </Box>
    </Dialog>
  )
}
