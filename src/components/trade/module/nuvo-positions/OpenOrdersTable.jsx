import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TablePagination,
} from '@mui/material'
import classNames from 'classnames'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'

import { cancelOrderById } from '@/apis'
import TokenLogo from '@/components/public/tokenLogo'
import Empty from '@/components/basc-components/Empty'
import NudexPair from '@/components/basc-components/NudexPair'
import useUserStore from '@/models/useUserStore'
import useToast from '@/hooks/useToast'
import useOpenOrderList from '@/hooks/useOpenOrderList'

export default function OpenOrdersTable({ currentOnly, setTotal }) {
  const { t } = useTranslation()
  const toast = useToast()
  const [current, setCurrent] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const { orderList, total } = useOpenOrderList({ pageSize, pageNum: current, currentOnly })
  const initDexAssets = useUserStore((state) => state.initDexAssets)

  const cancelOrder = async (order) => {
    const success = await cancelOrderById(order.orderId).catch((err) => {
      toast.error(err.msg)
    })
    if (success) {
      initDexAssets()
      toast.success(t('trade.cancelSuccess'))
    }
  }

  useEffect(() => {
    setTotal(total)
  }, [setTotal, total])

  useEffect(() => {
    setCurrent(1)
  }, [currentOnly])

  return (
    <>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>{t('table.tokenPair')}</TableCell>
              <TableCell>{t('table.type')}</TableCell>
              <TableCell>{t('table.price')}</TableCell>
              <TableCell>{t('table.fillTotal')}</TableCell>
              <TableCell>{t('table.fillOrder')}</TableCell>
              <TableCell>{t('table.orderTime')}</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          {orderList.length > 0 ? (
            <TableBody>
              {orderList.map((e) => (
                <TableRow key={e.pairId + e.createTime}>
                  <TableCell className="token">
                    <TokenLogo pairId={e.pairId} type="middle" />
                    <NudexPair pairId={e.pairId} />
                  </TableCell>
                  <TableCell className={classNames(['limit', e.orderType])}>
                    {t(`trade.${e.tradeType}`)}
                    <br />
                    {t(`public.${e.orderType}`)}
                  </TableCell>
                  <TableCell>{e.tradeType === 'market' ? t(`trade.market`) : e.price}</TableCell>
                  <TableCell>
                    {e.filledQuantity}
                    <br />
                    {e.quantity}
                  </TableCell>
                  <TableCell>
                    {e.filledValue}
                    <br />
                    {e.value}
                  </TableCell>
                  <TableCell>
                    {dayjs(Number(e.createTime)).format('YYYY-MM-DD')}
                    <br />
                    {dayjs(Number(e.createTime)).format('HH:mm:ss')}
                  </TableCell>
                  <TableCell align="right">
                    <Button size="small" variant="text" onClick={() => cancelOrder(e)}>
                      {t('trade.cancel')}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableRow className="empty">
                <TableCell colSpan="8">
                  <Empty className="w-full" />
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>
      </TableContainer>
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
